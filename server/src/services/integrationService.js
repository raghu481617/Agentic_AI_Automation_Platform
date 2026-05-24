const config = require('../config');
const Integration = require('../models/Integration');
const { encrypt, decrypt } = require('../utils/crypto');

const OAUTH_SCOPES = {
  gmail: ['https://www.googleapis.com/auth/gmail.send', 'https://www.googleapis.com/auth/gmail.readonly'],
  slack: ['chat:write', 'channels:read', 'groups:read'],
  discord: ['bot'],
  'google-sheets': ['https://www.googleapis.com/auth/spreadsheets'],
  openrouter: ['basic'],
  gemini: ['basic']
};

const OAUTH_PROVIDER_CONFIG = {
  gmail: { clientId: () => config.gmailClientId, clientSecret: () => config.gmailClientSecret },
  slack: { clientId: () => config.slackClientId, clientSecret: () => config.slackClientSecret },
  discord: { clientId: () => config.discordClientId, clientSecret: () => config.discordClientSecret },
  'google-sheets': { clientId: () => config.googleClientId, clientSecret: () => config.googleClientSecret },
};

function isSupportedProvider(provider) {
  return Object.prototype.hasOwnProperty.call(OAUTH_SCOPES, provider);
}

function isOAuthProvider(provider) {
  return Object.prototype.hasOwnProperty.call(OAUTH_PROVIDER_CONFIG, provider);
}

function isProviderConfigured(provider) {
  if (provider === 'openrouter') return Boolean(config.openRouterApiKey);
  if (provider === 'gemini') return Boolean(config.geminiApiKey);
  if (!isOAuthProvider(provider)) return false;
  const providerConfig = OAUTH_PROVIDER_CONFIG[provider];
  return Boolean(providerConfig.clientId() && providerConfig.clientSecret());
}

function buildOAuthUrl(provider, state) {
  if (provider === 'gmail' || provider === 'google-sheets') {
    const clientId = config.googleClientId;
    const redirectUri = config.googleOauthRedirectUri;
    const scope = OAUTH_SCOPES[provider].join(' ');
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      access_type: 'offline',
      prompt: 'consent',
      scope,
      state
    });
    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  }

  const baseUrl = config.clientUrl || 'http://localhost:3000';
  return `${baseUrl}/integrations?provider=${encodeURIComponent(provider)}&state=${encodeURIComponent(state)}`;
}

function parseOAuthState(state) {
  if (!state) return null;
  try {
    const decoded = Buffer.from(String(state), 'base64').toString('utf8');
    const payload = JSON.parse(decoded);
    if (!payload.ownerId || !payload.provider) return null;
    return payload;
  } catch (err) {
    return null;
  }
}

async function exchangeGoogleOAuthCode(provider, code) {
  if (!code) throw new Error('MISSING_OAUTH_CODE');
  const clientId = config.googleClientId;
  const clientSecret = config.googleClientSecret;
  const redirectUri = config.googleOauthRedirectUri;

  if (!clientId || !clientSecret) {
    const error = new Error('PROVIDER_NOT_CONFIGURED');
    error.code = 'PROVIDER_NOT_CONFIGURED';
    throw error;
  }

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code'
    })
  });

  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.error_description || payload.error || 'GOOGLE_TOKEN_EXCHANGE_FAILED');
    error.code = payload.error || 'GOOGLE_TOKEN_EXCHANGE_FAILED';
    error.details = payload;
    throw error;
  }

  return {
    accessToken: payload.access_token,
    refreshToken: payload.refresh_token || '',
    expiresIn: payload.expires_in || 3600,
    scope: payload.scope || '',
    tokenType: payload.token_type || 'Bearer'
  };
}

async function refreshGoogleOAuthToken(refreshToken) {
  if (!refreshToken) throw new Error('MISSING_REFRESH_TOKEN');
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      refresh_token: refreshToken,
      client_id: config.googleClientId,
      client_secret: config.googleClientSecret,
      grant_type: 'refresh_token'
    })
  });

  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.error_description || payload.error || 'GOOGLE_TOKEN_REFRESH_FAILED');
    error.code = payload.error || 'GOOGLE_TOKEN_REFRESH_FAILED';
    error.details = payload;
    throw error;
  }

  return {
    accessToken: payload.access_token,
    expiresIn: payload.expires_in || 3600,
    scope: payload.scope || '',
    tokenType: payload.token_type || 'Bearer'
  };
}

async function listIntegrations(ownerId) {
  const integrations = await Integration.find({ owner: ownerId }).sort({ provider: 1 });
  return integrations.map((integration) => ({
    id: integration._id,
    provider: integration.provider,
    status: integration.status,
    connected: integration.status === 'connected',
    connectedAt: integration.connectedAt,
    scopes: integration.scopes,
    lastError: integration.lastError
  }));
}

async function getStatusSummary(ownerId) {
  const integrations = await Integration.find({ owner: ownerId });
  const summary = {};

  for (const provider of Object.keys(OAUTH_SCOPES)) {
    const record = integrations.find((item) => item.provider === provider);
    const configured = isProviderConfigured(provider);
    summary[provider] = {
      provider,
      connected: provider === 'openrouter' || provider === 'gemini'
        ? configured
        : Boolean(record && record.status === 'connected'),
      status: provider === 'openrouter' || provider === 'gemini'
        ? (configured ? 'configured' : 'needs_setup')
        : (record ? record.status : 'disconnected'),
      lastError: record ? record.lastError : (configured ? '' : 'PROVIDER_NOT_CONFIGURED'),
      scopes: record ? record.scopes : OAUTH_SCOPES[provider],
      configured,
      connectable: isOAuthProvider(provider),
      providerType: isOAuthProvider(provider) ? 'oauth' : 'api-key',
      setupRequired: isOAuthProvider(provider) ? !configured : false
    };
  }

  return summary;
}

async function startOAuth(ownerId, provider) {
  if (!isSupportedProvider(provider)) throw new Error('UNSUPPORTED_PROVIDER');
  if (provider === 'openrouter' || provider === 'gemini') {
    return {
      provider,
      state: null,
      scopes: OAUTH_SCOPES[provider],
      authorizationUrl: null,
      configured: isProviderConfigured(provider),
      providerType: 'api-key'
    };
  }

  if (!isProviderConfigured(provider)) {
    const error = new Error('PROVIDER_NOT_CONFIGURED');
    error.code = 'PROVIDER_NOT_CONFIGURED';
    throw error;
  }
  const state = Buffer.from(JSON.stringify({ ownerId: String(ownerId), provider, ts: Date.now() })).toString('base64');
  return {
    provider,
    state,
    scopes: OAUTH_SCOPES[provider],
    authorizationUrl: buildOAuthUrl(provider, state),
    providerType: 'oauth'
  };
}

async function connectProvider(ownerId, provider, payload = {}) {
  if (!isSupportedProvider(provider)) throw new Error('UNSUPPORTED_PROVIDER');

  if (provider === 'openrouter' || provider === 'gemini') {
    const configured = isProviderConfigured(provider);
    const integration = await Integration.findOneAndUpdate(
      { owner: ownerId, provider },
      {
        owner: ownerId,
        provider,
        status: configured ? 'connected' : 'disconnected',
        connectedAt: configured ? new Date() : null,
        lastError: configured ? '' : 'PROVIDER_NOT_CONFIGURED',
        scopes: OAUTH_SCOPES[provider],
        accessTokenEncrypted: '',
        refreshTokenEncrypted: '',
        tokenExpiresAt: null,
        metadata: { configuredByEnv: configured }
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return {
      id: integration._id,
      provider: integration.provider,
      status: integration.status,
      connected: configured,
      connectedAt: integration.connectedAt,
      scopes: integration.scopes,
      configured,
      providerType: 'api-key'
    };
  }

  if (!isProviderConfigured(provider)) throw new Error('PROVIDER_NOT_CONFIGURED');

  let accessToken = payload.accessToken || '';
  let refreshToken = payload.refreshToken || '';
  let expiresAt = payload.expiresAt ? new Date(payload.expiresAt) : new Date(Date.now() + 1000 * 60 * 60);

  if (provider === 'gmail' || provider === 'google-sheets') {
    if (payload.code && !payload.accessToken) {
      const tokenResponse = await exchangeGoogleOAuthCode(provider, payload.code);
      accessToken = tokenResponse.accessToken;
      refreshToken = tokenResponse.refreshToken || refreshToken;
      expiresAt = new Date(Date.now() + tokenResponse.expiresIn * 1000);
    }

    if (!accessToken) {
      throw new Error('MISSING_OAUTH_TOKEN');
    }
  } else {
    accessToken = accessToken || payload.code || `dev-${provider}-access-token`;
    refreshToken = refreshToken || `dev-${provider}-refresh-token`;
  }
  const scopes = Array.isArray(payload.scopes) && payload.scopes.length ? payload.scopes : OAUTH_SCOPES[provider];

  const integration = await Integration.findOneAndUpdate(
    { owner: ownerId, provider },
    {
      owner: ownerId,
      provider,
      status: 'connected',
      connectedAt: new Date(),
      lastError: '',
      scopes,
      accessTokenEncrypted: encrypt(accessToken),
      refreshTokenEncrypted: encrypt(refreshToken),
      tokenExpiresAt: expiresAt,
      metadata: payload.metadata || {}
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return {
    id: integration._id,
    provider: integration.provider,
    status: integration.status,
    connected: true,
    connectedAt: integration.connectedAt,
    scopes: integration.scopes,
    providerType: 'oauth'
  };
}

async function handleOAuthCallback(ownerId, provider, payload = {}) {
  if (!isSupportedProvider(provider)) throw new Error('UNSUPPORTED_PROVIDER');
  if (provider === 'openrouter' || provider === 'gemini') {
    return connectProvider(ownerId, provider, payload);
  }

  if (!isProviderConfigured(provider)) throw new Error('PROVIDER_NOT_CONFIGURED');
  if (payload.error) {
    const integration = await Integration.findOneAndUpdate(
      { owner: ownerId, provider },
      { owner: ownerId, provider, status: 'error', lastError: String(payload.error) },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    return { id: integration._id, provider: integration.provider, status: integration.status, lastError: integration.lastError };
  }

  return connectProvider(ownerId, provider, payload);
}

async function handleOAuthCallbackFromState(payload = {}) {
  const statePayload = parseOAuthState(payload.state);
  if (!statePayload) throw new Error('INVALID_OAUTH_STATE');
  return handleOAuthCallback(statePayload.ownerId, statePayload.provider, payload);
}

async function disconnectProvider(ownerId, provider) {
  const integration = await Integration.findOneAndUpdate(
    { owner: ownerId, provider },
    {
      owner: ownerId,
      provider,
      status: 'disconnected',
      connectedAt: null,
      accessTokenEncrypted: '',
      refreshTokenEncrypted: '',
      tokenExpiresAt: null,
      lastError: ''
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return {
    id: integration._id,
    provider: integration.provider,
    status: integration.status,
    connected: false,
    providerType: isOAuthProvider(provider) ? 'oauth' : 'api-key'
  };
}

async function getIntegrationRecord(ownerId, provider) {
  return Integration.findOne({ owner: ownerId, provider });
}

async function getDecryptedTokens(ownerId, provider) {
  const integration = await getIntegrationRecord(ownerId, provider);
  if (!integration) return null;

  let accessToken = decrypt(integration.accessTokenEncrypted);
  const refreshToken = decrypt(integration.refreshTokenEncrypted);

  if (provider === 'gmail' || provider === 'google-sheets') {
    const isExpired = integration.tokenExpiresAt && integration.tokenExpiresAt.getTime() <= Date.now();
    if (isExpired && refreshToken) {
      const refreshed = await refreshGoogleOAuthToken(refreshToken);
      accessToken = refreshed.accessToken;
      integration.accessTokenEncrypted = encrypt(accessToken);
      integration.tokenExpiresAt = new Date(Date.now() + refreshed.expiresIn * 1000);
      await integration.save();
    }
  }

  return {
    accessToken,
    refreshToken,
    status: integration.status,
    tokenExpiresAt: integration.tokenExpiresAt
  };
}

module.exports = {
  listIntegrations,
  getStatusSummary,
  startOAuth,
  handleOAuthCallback,
  handleOAuthCallbackFromState,
  connectProvider,
  disconnectProvider,
  getIntegrationRecord,
  getDecryptedTokens,
  isSupportedProvider
};
