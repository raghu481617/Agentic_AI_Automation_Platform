function classifyFailure(error) {
  const code = String(error?.code || error?.message || 'TRANSIENT').toUpperCase();

  if (code.includes('AUTH')) return { category: 'AUTH_EXPIRED', action: 'escalate' };
  if (code.includes('RATE')) return { category: 'RATE_LIMIT', action: 'retry_with_backoff' };
  if (code.includes('MISSING')) return { category: 'MISSING_FIELDS', action: 'escalate' };
  if (code.includes('API')) return { category: 'API_FAILURE', action: 'retry_with_backoff' };

  return { category: 'TRANSIENT', action: 'retry_with_backoff' };
}

module.exports = { classifyFailure };
