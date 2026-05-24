const { validationResult } = require('express-validator');
const mongoose = require('mongoose');
const workflowService = require('../services/workflowService');
const executionService = require('../services/executionService');

function isValidWorkflowId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function handleValidation(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return true;
  }
  return false;
}

async function dashboard(req, res, next) {
  try {
    const metrics = await workflowService.getDashboardMetrics(req.user.id);
    res.json(metrics);
  } catch (err) {
    next(err);
  }
}

async function list(req, res, next) {
  try {
    const result = await workflowService.listWorkflows(req.user.id, req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    if (handleValidation(req, res)) return;
    const workflow = await workflowService.createWorkflow(req.user.id, req.body);
    res.status(201).json({ workflow });
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    if (!isValidWorkflowId(req.params.id)) {
      return res.status(404).json({ error: 'NOT_FOUND' });
    }
    const workflow = await workflowService.getWorkflowById(req.user.id, req.params.id);
    if (!workflow) return res.status(404).json({ error: 'NOT_FOUND' });
    res.json({ workflow });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    if (!isValidWorkflowId(req.params.id)) {
      return res.status(404).json({ error: 'NOT_FOUND' });
    }
    if (handleValidation(req, res)) return;
    const workflow = await workflowService.updateWorkflow(req.user.id, req.params.id, req.body);
    if (!workflow) return res.status(404).json({ error: 'NOT_FOUND' });
    res.json({ workflow });
  } catch (err) {
    next(err);
  }
}

async function duplicate(req, res, next) {
  try {
    if (!isValidWorkflowId(req.params.id)) {
      return res.status(404).json({ error: 'NOT_FOUND' });
    }
    const workflow = await workflowService.duplicateWorkflow(req.user.id, req.params.id);
    if (!workflow) return res.status(404).json({ error: 'NOT_FOUND' });
    res.status(201).json({ workflow });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    if (!isValidWorkflowId(req.params.id)) {
      return res.status(404).json({ error: 'NOT_FOUND' });
    }
    const deleted = await workflowService.deleteWorkflow(req.user.id, req.params.id);
    if (!deleted) return res.status(404).json({ error: 'NOT_FOUND' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

async function execute(req, res, next) {
  try {
    if (!isValidWorkflowId(req.params.id)) {
      return res.status(404).json({ error: 'NOT_FOUND' });
    }
    const execution = await executionService.executeWorkflow(req.user.id, req.params.id, req.body?.input || {});
    if (!execution) return res.status(404).json({ error: 'NOT_FOUND' });
    res.status(201).json({ execution });
  } catch (err) {
    next(err);
  }
}

async function generate(req, res, next) {
  try {
    if (handleValidation(req, res)) return;
    const workflow = workflowService.generateWorkflowFromPrompt(req.body.prompt || '');
    res.status(200).json({ workflow });
  } catch (err) {
    next(err);
  }
}

async function demo(req, res) {
  res.json({
    workflow: {
      _id: 'demo',
      name: 'Demo Workflow',
      description: 'A sample workflow to preview the editor shell.',
      status: 'draft',
      version: 1,
      nodes: [
        { id: 'start', type: 'trigger', position: { x: 120, y: 140 }, data: { label: 'Start' } },
        { id: 'action', type: 'action', position: { x: 360, y: 140 }, data: { label: 'Action' } }
      ],
      edges: [{ id: 'edge-1', source: 'start', target: 'action', label: 'next' }],
      tags: ['demo'],
      trigger: { type: 'manual' }
    }
  })
}

module.exports = {
  dashboard,
  list,
  create,
  getOne,
  update,
  duplicate,
  remove,
  execute,
  generate,
  demo
};
