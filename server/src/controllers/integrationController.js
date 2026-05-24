const { validationResult } = require('express-validator');
const integrationService = require('../services/integrationService');

function handleValidation(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return true;
  }
  return false;
}

async function list(req, res, next) {
  try {
    const integrations = await integrationService.listIntegrations(req.user.id);
    res.json({ integrations });
  } catch (err) {
    next(err);
  }
}

async function status(req, res, next) {
  try {
    const summary = await integrationService.getStatusSummary(req.user.id);
    res.json({ integrations: summary });
  } catch (err) {
    next(err);
  }
}

async function startOAuth(req, res, next) {
  try {
    const { provider } = req.params;
    const result = await integrationService.startOAuth(req.user.id, provider);
    res.json(result);
  } catch (err) {
    if (err.message === 'UNSUPPORTED_PROVIDER') return res.status(400).json({ error: 'UNSUPPORTED_PROVIDER' });
    if (err.message === 'PROVIDER_NOT_CONFIGURED') return res.status(400).json({ error: 'PROVIDER_NOT_CONFIGURED' });
    next(err);
  }
}

async function callback(req, res, next) {
  try {
    const { provider } = req.params;
    const result = await integrationService.handleOAuthCallback(req.user.id, provider, {
      code: req.query.code || req.body.code,
      error: req.query.error || req.body.error,
      accessToken: req.body.accessToken,
      refreshToken: req.body.refreshToken,
      scopes: req.body.scopes,
      expiresAt: req.body.expiresAt,
      metadata: req.body.metadata
    });
    res.json(result);
  } catch (err) {
    if (err.message === 'UNSUPPORTED_PROVIDER') return res.status(400).json({ error: 'UNSUPPORTED_PROVIDER' });
    if (err.message === 'PROVIDER_NOT_CONFIGURED') return res.status(400).json({ error: 'PROVIDER_NOT_CONFIGURED' });
    next(err);
  }
}

async function upsert(req, res, next) {
  try {
    if (handleValidation(req, res)) return;
    const { provider } = req.body;
    const result = await integrationService.connectProvider(req.user.id, provider, req.body);
    res.status(201).json(result);
  } catch (err) {
    if (err.message === 'UNSUPPORTED_PROVIDER') return res.status(400).json({ error: 'UNSUPPORTED_PROVIDER' });
    if (err.message === 'PROVIDER_NOT_CONFIGURED') return res.status(400).json({ error: 'PROVIDER_NOT_CONFIGURED' });
    next(err);
  }
}

async function disconnect(req, res, next) {
  try {
    const result = await integrationService.disconnectProvider(req.user.id, req.params.provider);
    res.json(result);
  } catch (err) {
    if (err.message === 'UNSUPPORTED_PROVIDER') return res.status(400).json({ error: 'UNSUPPORTED_PROVIDER' });
    next(err);
  }
}

async function oauthError(req, res) {
  res.status(400).json({ error: 'OAUTH_ERROR', message: req.query.message || 'OAuth flow failed' });
}

module.exports = {
  list,
  status,
  startOAuth,
  callback,
  upsert,
  disconnect,
  oauthError
};
