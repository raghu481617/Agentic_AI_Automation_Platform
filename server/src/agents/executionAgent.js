const integrationService = require('../services/integrationService');

function base64UrlEncode(input) {
  return Buffer.from(String(input))
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function buildGmailRawMessage({ from, to, subject, text }) {
  const lines = [
    `To: ${to}`,
    `From: ${from}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'MIME-Version: 1.0',
    `Subject: ${subject}`,
    '',
    text
  ];
  return base64UrlEncode(lines.join('\r\n'));
}

function resolveRecipient(inputRecipient, nodeRecipient, ownerEmail) {
  const candidate = String(inputRecipient || nodeRecipient || ownerEmail || '').trim();
  if (!candidate) return ownerEmail || '';
  if (candidate === 'me@example.com' || candidate === 'my inbox' || candidate === 'my email' || candidate.endsWith('@example.com')) {
    return ownerEmail || candidate;
  }
  return candidate;
}

function resolveSheetTarget(input, nodeConfig) {
  const spreadsheetId = String(
    input.spreadsheetId ||
    nodeConfig.spreadsheetId ||
    nodeConfig.googleSheetsSpreadsheetId ||
    process.env.GOOGLE_SHEETS_SPREADSHEET_ID ||
    ''
  ).trim();

  const range = String(
    input.range ||
    nodeConfig.range ||
    nodeConfig.sheetRange ||
    process.env.GOOGLE_SHEETS_RANGE ||
    'Sheet1!A:Z'
  ).trim();

  return { spreadsheetId, range };
}

function normalizeSheetRowValues({ input, node, context }) {
  if (Array.isArray(input.rowValues) && input.rowValues.length) return input.rowValues;
  if (input.rowData && Array.isArray(input.rowData)) return input.rowData;
  if (input.rowData && typeof input.rowData === 'object') return Object.values(input.rowData);

  const sentEmail = input.sentEmail || {};
  const draftEmail = input.draftEmail || {};

  return [
    new Date().toISOString(),
    node.id,
    node?.data?.label || node.type,
    node?.data?.action || node.type,
    node?.data?.provider || '',
    input.name || input.fullName || input.email || context.ownerEmail || '',
    input.subject || draftEmail.subject || sentEmail.subject || '',
    input.recipient || draftEmail.recipient || sentEmail.recipient || context.ownerEmail || '',
    sentEmail.messageId || '',
    JSON.stringify(input)
  ];
}

async function sendGmailMessage({ ownerId, ownerEmail, to, subject, body }) {
  const tokens = await integrationService.getDecryptedTokens(ownerId, 'gmail');
  if (!tokens || !tokens.accessToken) {
    const error = new Error('GMAIL_NOT_CONNECTED');
    error.code = 'GMAIL_NOT_CONNECTED';
    throw error;
  }

  const recipient = to || ownerEmail;
  const message = buildGmailRawMessage({
    from: ownerEmail || recipient,
    to: recipient,
    subject,
    text: body
  });

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${tokens.accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ raw: message })
  });

  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.error?.message || 'GMAIL_SEND_FAILED');
    error.code = payload.error?.status || 'GMAIL_SEND_FAILED';
    error.details = payload;
    throw error;
  }

  return payload;
}

async function appendGoogleSheetRow({ ownerId, input, node, context }) {
  const tokens = await integrationService.getDecryptedTokens(ownerId, 'google-sheets');
  if (!tokens || !tokens.accessToken) {
    const error = new Error('GOOGLE_SHEETS_NOT_CONNECTED');
    error.code = 'GOOGLE_SHEETS_NOT_CONNECTED';
    throw error;
  }

  const { spreadsheetId, range } = resolveSheetTarget(input, node?.data?.config || {});
  if (!spreadsheetId) {
    return {
      skipped: true,
      reason: 'GOOGLE_SHEETS_SPREADSHEET_ID_REQUIRED',
      spreadsheetId: '',
      range
    };
  }

  const values = normalizeSheetRowValues({ input, node, context });
  const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(range)}:append`);
  url.searchParams.set('valueInputOption', 'USER_ENTERED');
  url.searchParams.set('insertDataOption', 'INSERT_ROWS');

  const response = await fetch(url.toString(), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${tokens.accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ values: [values] })
  });

  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.error?.message || 'GOOGLE_SHEETS_APPEND_FAILED');
    error.code = payload.error?.status || 'GOOGLE_SHEETS_APPEND_FAILED';
    error.details = payload;
    throw error;
  }

  return payload;
}

async function executeNode(node, input = {}, context = {}) {
  const action = node?.data?.action || node.type;
  const provider = node?.data?.provider || null;
  const config = node?.data?.config || {};

  if (action === 'send_email' && provider === 'gmail') {
    const recipient = resolveRecipient(input.recipient, config.recipient, context.ownerEmail);
    const subject = input.subject || config.subject || 'New message from Agentic AI App';
    const body = input.body || config.body || 'This email was sent by your automated workflow.';
    const gmailResult = await sendGmailMessage({
      ownerId: context.ownerId,
      ownerEmail: context.ownerEmail,
      to: recipient,
      subject,
      body
    });

    return {
      nodeId: node.id,
      output: {
        ...input,
        lastNodeType: node.type,
        label: node?.data?.label || node.type,
        sentEmail: {
          provider: 'gmail',
          recipient,
          subject,
          messageId: gmailResult.id || null
        }
      }
    };
  }

  if (action === 'append_sheet_row' && provider === 'google-sheets') {
    const sheetsResult = await appendGoogleSheetRow({ ownerId: context.ownerId, input, node, context });

    return {
      nodeId: node.id,
      output: {
        ...input,
        lastNodeType: node.type,
        label: node?.data?.label || node.type,
        sheetAppend: {
          provider: 'google-sheets',
          spreadsheetId: sheetsResult.spreadsheetId || node?.data?.config?.spreadsheetId || process.env.GOOGLE_SHEETS_SPREADSHEET_ID || '',
          range: sheetsResult.tableRange || node?.data?.config?.range || process.env.GOOGLE_SHEETS_RANGE || 'Sheet1!A:Z',
          updatedRange: sheetsResult.updates?.updatedRange || null,
          updatedRows: sheetsResult.updates?.updatedRows || null
        },
        sheetAppendSkipped: Boolean(sheetsResult.skipped),
        sheetAppendReason: sheetsResult.reason || null
      }
    };
  }

  if (action === 'draft_email' && provider === 'gmail') {
    const recipient = resolveRecipient(input.recipient, config.recipient, context.ownerEmail);
    const subject = input.subject || config.subject || 'Draft from Agentic AI App';
    const body = input.body || config.body || 'Draft generated by the workflow.';

    return {
      nodeId: node.id,
      output: {
        ...input,
        lastNodeType: node.type,
        label: node?.data?.label || node.type,
        draftEmail: { provider: 'gmail', recipient, subject, body }
      }
    };
  }

  return {
    nodeId: node.id,
    output: {
      ...input,
      lastNodeType: node.type,
      label: node?.data?.label || node.type
    }
  };
}

module.exports = { executeNode };
