function buildTimelineEvent({ agent, eventType, message, level = 'info', metadata = {} }) {
  return {
    agent,
    eventType,
    message,
    level,
    metadata,
    createdAt: new Date()
  };
}

module.exports = { buildTimelineEvent };
