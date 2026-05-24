const Execution = require('../models/Execution');
const ExecutionLog = require('../models/ExecutionLog');
const Workflow = require('../models/Workflow');
const orchestrator = require('../agents/orchestrator');
const authService = require('./authService');

async function appendLog({ executionId, workflowId, nodeId = null, agent = null, level = 'info', eventType, message, metadata = {} }) {
  return ExecutionLog.create({
    execution: executionId,
    workflow: workflowId,
    nodeId,
    agent,
    level,
    eventType,
    message,
    metadata
  });
}

async function executeWorkflow(ownerId, workflowId, input = {}) {
  const workflow = await Workflow.findOne({ _id: workflowId, owner: ownerId });
  if (!workflow) return null;
  const owner = await authService.getUserById(ownerId);

  const execution = await Execution.create({
    workflow: workflow._id,
    workflowSnapshot: workflow.toObject(),
    status: 'RUNNING',
    input,
    output: {},
    error: null,
    retryCount: 0,
    startedAt: new Date(),
    langGraph: process.env.LANGGRAPH_AVAILABLE === 'true' ? 'available' : 'not-installed'
  });

  await appendLog({
    executionId: execution._id,
    workflowId: workflow._id,
    agent: 'monitoring',
    level: 'info',
    eventType: 'execution_started',
    message: 'Workflow execution started',
    metadata: { langGraph: execution.langGraph }
  });

  try {
    const result = await orchestrator.run(workflow.toObject(), input, {
      ownerId,
      ownerEmail: owner?.email || '',
      onEvent: async (event) => {
        await appendLog({
          executionId: execution._id,
          workflowId: workflow._id,
          agent: event.agent,
          level: event.level || 'info',
          eventType: event.eventType,
          message: event.message,
          metadata: event.metadata || {}
        });
      }
    });

    execution.output = result.output;
    execution.status = 'COMPLETED';
    execution.completedAt = new Date();
    execution.duration = execution.completedAt.getTime() - execution.startedAt.getTime();
    await execution.save();

    await appendLog({
      executionId: execution._id,
      workflowId: workflow._id,
      agent: 'monitoring',
      level: 'success',
      eventType: 'execution_completed',
      message: 'Workflow execution completed successfully',
      metadata: { duration: execution.duration }
    });

    return execution;
  } catch (error) {
    execution.status = 'FAILED';
    execution.error = { message: error.message, code: error.code || 'EXECUTION_FAILURE' };
    execution.completedAt = new Date();
    execution.duration = execution.completedAt.getTime() - execution.startedAt.getTime();
    await execution.save();

    await appendLog({
      executionId: execution._id,
      workflowId: workflow._id,
      agent: 'recovery',
      level: 'error',
      eventType: 'execution_failed',
      message: 'Workflow execution failed',
      metadata: execution.error
    });

    throw error;
  }
}

async function listExecutions(ownerId, query = {}) {
  const workflowFilter = await Workflow.find({ owner: ownerId }).distinct('_id');
  const filter = { workflow: { $in: workflowFilter } };

  if (query.status) filter.status = query.status;

  const page = Math.max(parseInt(query.page || '1', 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || '10', 10), 1), 100);

  const [items, total] = await Promise.all([
    Execution.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Execution.countDocuments(filter)
  ]);

  return { items, total, page, limit };
}

async function getExecutionById(ownerId, executionId) {
  const workflowIds = await Workflow.find({ owner: ownerId }).distinct('_id');
  return Execution.findOne({ _id: executionId, workflow: { $in: workflowIds } });
}

async function getTimeline(ownerId, executionId) {
  const execution = await getExecutionById(ownerId, executionId);
  if (!execution) return null;

  const logs = await ExecutionLog.find({ execution: execution._id }).sort({ createdAt: 1 });
  return { execution, logs };
}

async function pauseExecution(ownerId, executionId) {
  const execution = await getExecutionById(ownerId, executionId);
  if (!execution) return null;
  if (!['RUNNING', 'RETRYING'].includes(execution.status)) return execution;
  execution.status = 'PAUSED';
  await execution.save();
  await appendLog({
    executionId: execution._id,
    workflowId: execution.workflow,
    agent: 'monitoring',
    level: 'warning',
    eventType: 'execution_paused',
    message: 'Execution paused by user'
  });
  return execution;
}

async function resumeExecution(ownerId, executionId) {
  const execution = await getExecutionById(ownerId, executionId);
  if (!execution) return null;
  if (execution.status !== 'PAUSED') return execution;
  execution.status = 'RUNNING';
  await execution.save();
  await appendLog({
    executionId: execution._id,
    workflowId: execution.workflow,
    agent: 'monitoring',
    level: 'info',
    eventType: 'execution_resumed',
    message: 'Execution resumed by user'
  });
  return execution;
}

async function cancelExecution(ownerId, executionId) {
  const execution = await getExecutionById(ownerId, executionId);
  if (!execution) return null;
  if (['COMPLETED', 'FAILED', 'CANCELLED'].includes(execution.status)) return execution;
  execution.status = 'CANCELLED';
  execution.completedAt = new Date();
  execution.duration = execution.completedAt.getTime() - (execution.startedAt ? execution.startedAt.getTime() : execution.completedAt.getTime());
  await execution.save();
  await appendLog({
    executionId: execution._id,
    workflowId: execution.workflow,
    agent: 'monitoring',
    level: 'warning',
    eventType: 'execution_cancelled',
    message: 'Execution cancelled by user'
  });
  return execution;
}

module.exports = {
  executeWorkflow,
  listExecutions,
  getExecutionById,
  getTimeline,
  pauseExecution,
  resumeExecution,
  cancelExecution
};
