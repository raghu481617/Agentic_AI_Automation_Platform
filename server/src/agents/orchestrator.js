const plannerAgent = require('./plannerAgent');
const executionAgent = require('./executionAgent');
const validationAgent = require('./validationAgent');
const recoveryAgent = require('./recoveryAgent');
const monitoringAgent = require('./monitoringAgent');

async function run(workflowSnapshot, input = {}, hooks = {}) {
  const timeline = [];
  const pushEvent = async (event) => {
    timeline.push(event);
    if (typeof hooks.onEvent === 'function') {
      await hooks.onEvent(event);
    }
  };

  const planner = await plannerAgent.plan(workflowSnapshot);
  await pushEvent(monitoringAgent.buildTimelineEvent({
    agent: 'planner',
    eventType: 'planner_planned',
    message: 'Planner produced node order',
    metadata: { planner }
  }));

  let output = { ...input };
  const orderedNodes = (workflowSnapshot?.nodes || []).slice().sort((a, b) => {
    const aIndex = planner.order.indexOf(a.id);
    const bIndex = planner.order.indexOf(b.id);
    return aIndex - bIndex;
  });

  for (const node of orderedNodes) {
    await pushEvent(monitoringAgent.buildTimelineEvent({
      agent: 'execution',
      eventType: 'node_started',
      message: `Starting node ${node.id}`,
      metadata: { nodeId: node.id }
    }));

    const result = await executionAgent.executeNode(node, output, {
      ownerId: hooks.ownerId,
      ownerEmail: hooks.ownerEmail
    });
    output = result.output;

    const validation = validationAgent.validateExecution({ workflowSnapshot, output });
    await pushEvent(monitoringAgent.buildTimelineEvent({
      agent: 'validation',
      eventType: validation.valid ? 'node_validated' : 'validation_failed',
      message: validation.valid ? `Node ${node.id} validated` : `Node ${node.id} missing fields`,
      level: validation.valid ? 'success' : 'warning',
      metadata: { nodeId: node.id, validation }
    }));

    if (!validation.valid) {
      const recovery = recoveryAgent.classifyFailure({ code: 'MISSING_FIELDS', message: 'Workflow output missing required fields' });
      await pushEvent(monitoringAgent.buildTimelineEvent({
        agent: 'recovery',
        eventType: 'recovery_decision',
        message: `Recovery chose ${recovery.action}`,
        level: 'warning',
        metadata: { nodeId: node.id, recovery }
      }));
    }
  }

  await pushEvent(monitoringAgent.buildTimelineEvent({
    agent: 'monitoring',
    eventType: 'orchestration_complete',
    message: 'Execution orchestration completed',
    level: 'success',
    metadata: { confidence: planner.confidence }
  }));

  return { timeline, planner, output };
}

module.exports = { run };
