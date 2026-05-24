const { validationResult } = require('express-validator');
const executionService = require('../services/executionService');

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
    const result = await executionService.listExecutions(req.user.id, req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    const execution = await executionService.getExecutionById(req.user.id, req.params.id);
    if (!execution) return res.status(404).json({ error: 'NOT_FOUND' });
    res.json({ execution });
  } catch (err) {
    next(err);
  }
}

async function timeline(req, res, next) {
  try {
    const result = await executionService.getTimeline(req.user.id, req.params.id);
    if (!result) return res.status(404).json({ error: 'NOT_FOUND' });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function pause(req, res, next) {
  try {
    const execution = await executionService.pauseExecution(req.user.id, req.params.id);
    if (!execution) return res.status(404).json({ error: 'NOT_FOUND' });
    res.json({ execution });
  } catch (err) {
    next(err);
  }
}

async function resume(req, res, next) {
  try {
    const execution = await executionService.resumeExecution(req.user.id, req.params.id);
    if (!execution) return res.status(404).json({ error: 'NOT_FOUND' });
    res.json({ execution });
  } catch (err) {
    next(err);
  }
}

async function cancel(req, res, next) {
  try {
    const execution = await executionService.cancelExecution(req.user.id, req.params.id);
    if (!execution) return res.status(404).json({ error: 'NOT_FOUND' });
    res.json({ execution });
  } catch (err) {
    next(err);
  }
}

async function executeWorkflow(req, res, next) {
  try {
    if (handleValidation(req, res)) return;
    const execution = await executionService.executeWorkflow(req.user.id, req.params.id, req.body.input || {});
    if (!execution) return res.status(404).json({ error: 'NOT_FOUND' });
    res.status(201).json({ execution });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  list,
  getOne,
  timeline,
  pause,
  resume,
  cancel,
  executeWorkflow
};
