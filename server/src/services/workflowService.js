const Workflow = require('../models/Workflow');

function buildNodeFromStep(step, index) {
  const x = 120 + index * 220;
  const y = 140 + (index % 2) * 120;
  return {
    id: `${step.kind}-${index + 1}`,
    type: step.kind,
    position: { x, y },
    data: {
      label: step.label,
      description: step.description,
      provider: step.provider || null,
      action: step.action || null,
      config: step.config || {}
    }
  };
}

function generateWorkflowFromPrompt(prompt = '') {
  const text = String(prompt || '').toLowerCase();
  const steps = [];

  const pushAction = (label, action, provider = null, config = {}) => {
    steps.push({ kind: 'action', label, action, provider, config });
  };

  const hasEmail = text.includes('email') || text.includes('gmail');
  const hasSheets = text.includes('sheet') || text.includes('spreadsheet');
  const hasSlack = text.includes('slack') || text.includes('discord') || text.includes('notify');

  if (hasEmail && hasSheets) {
    steps.push({ kind: 'trigger', label: 'Manual Trigger', action: 'manual_start' });
    pushAction('Append Row', 'append_sheet_row', 'google-sheets', {
      range: 'Sheet1!A:Z',
      spreadsheetId: ''
    });
    pushAction('Draft Email', 'draft_email', 'gmail', { subject: 'Auto-generated email' });
    pushAction('Send Email', 'send_email', 'gmail', { recipient: 'me@example.com' });
  } else if (hasEmail) {
    steps.push({ kind: 'trigger', label: 'Manual Trigger', action: 'manual_start' });
    pushAction('Draft Email', 'draft_email', 'gmail', { subject: 'Auto-generated email' });
    pushAction('Send Email', 'send_email', 'gmail', { recipient: 'me@example.com' });
  } else if (text.includes('invoice')) {
    steps.push({ kind: 'trigger', label: 'New Invoice', action: 'invoice_received' });
    pushAction('Validate Invoice', 'validate_invoice');
    pushAction('Route for Approval', 'route_approval');
  } else if (hasSlack) {
    steps.push({ kind: 'trigger', label: 'Manual Trigger', action: 'manual_start' });
    pushAction('Compose Message', 'compose_message');
    pushAction(text.includes('discord') ? 'Send Discord Message' : 'Send Slack Message', text.includes('discord') ? 'post_discord_message' : 'post_slack_message', text.includes('discord') ? 'discord' : 'slack');
  } else if (hasSheets) {
    steps.push({ kind: 'trigger', label: 'Manual Trigger', action: 'manual_start' });
    pushAction('Append Row', 'append_sheet_row', 'google-sheets', {
      range: 'Sheet1!A:Z',
      spreadsheetId: ''
    });
  } else {
    steps.push({ kind: 'trigger', label: 'Manual Trigger', action: 'manual_start' });
    pushAction('Decision', 'route_decision', null, { branch: 'default' });
    pushAction('Finalize', 'finalize_task');
  }

  const nodes = steps.map(buildNodeFromStep);
  const edges = nodes.slice(1).map((node, index) => ({
    id: `edge-${index + 1}`,
    source: nodes[index].id,
    target: node.id,
    label: 'next'
  }));

  return {
    name: text.includes('invoice') ? 'Invoice Routing Flow' : hasEmail && hasSheets ? 'Gmail and Sheets Signup Flow' : hasEmail ? 'Email Automation Flow' : hasSheets ? 'Google Sheets Flow' : 'Generated Workflow',
    description: prompt,
    status: 'draft',
    trigger: { type: 'manual' },
    nodes,
    edges,
    tags: text.includes('invoice') ? ['invoice'] : hasEmail && hasSheets ? ['gmail', 'google-sheets'] : hasEmail ? ['email'] : hasSheets ? ['google-sheets'] : ['generated'],
    version: 1
  };
}

function normalizeTags(tags) {
  if (!Array.isArray(tags)) return [];
  return tags.map((tag) => String(tag).trim()).filter(Boolean);
}

async function listWorkflows(ownerId, query = {}) {
  const filter = { owner: ownerId };

  if (query.status) filter.status = query.status;
  if (query.search) {
    const term = String(query.search).trim();
    if (term) filter.$or = [
      { name: { $regex: term, $options: 'i' } },
      { description: { $regex: term, $options: 'i' } },
      { tags: { $in: [new RegExp(term, 'i')] } }
    ];
  }

  const page = Math.max(parseInt(query.page || '1', 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || '10', 10), 1), 100);
  const sortBy = query.sortBy || 'updatedAt';
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

  const [items, total] = await Promise.all([
    Workflow.find(filter).sort({ [sortBy]: sortOrder }).skip((page - 1) * limit).limit(limit),
    Workflow.countDocuments(filter)
  ]);

  return { items, total, page, limit };
}

async function getDashboardMetrics(ownerId) {
  const [totalWorkflows, activeWorkflows, pausedWorkflows, archivedWorkflows] = await Promise.all([
    Workflow.countDocuments({ owner: ownerId }),
    Workflow.countDocuments({ owner: ownerId, status: 'active' }),
    Workflow.countDocuments({ owner: ownerId, status: 'paused' }),
    Workflow.countDocuments({ owner: ownerId, status: 'archived' })
  ]);

  const recentWorkflows = await Workflow.find({ owner: ownerId })
    .sort({ updatedAt: -1 })
    .limit(5)
    .select('name status version updatedAt executionCount');

  return {
    totalWorkflows,
    activeWorkflows,
    pausedWorkflows,
    archivedWorkflows,
    recentWorkflows
  };
}

async function createWorkflow(ownerId, payload) {
  const workflow = await Workflow.create({
    owner: ownerId,
    name: payload.name,
    description: payload.description || '',
    status: payload.status || 'draft',
    trigger: payload.trigger || {},
    nodes: payload.nodes || [],
    edges: payload.edges || [],
    tags: normalizeTags(payload.tags),
    version: payload.version || 1
  });

  return workflow;
}

async function getWorkflowById(ownerId, workflowId) {
  return Workflow.findOne({ _id: workflowId, owner: ownerId });
}

async function updateWorkflow(ownerId, workflowId, payload) {
  const workflow = await Workflow.findOne({ _id: workflowId, owner: ownerId });
  if (!workflow) return null;

  if (payload.name !== undefined) workflow.name = payload.name;
  if (payload.description !== undefined) workflow.description = payload.description;
  if (payload.status !== undefined) workflow.status = payload.status;
  if (payload.trigger !== undefined) workflow.trigger = payload.trigger;
  if (payload.nodes !== undefined) workflow.nodes = payload.nodes;
  if (payload.edges !== undefined) workflow.edges = payload.edges;
  if (payload.tags !== undefined) workflow.tags = normalizeTags(payload.tags);
  workflow.version = typeof payload.version === 'number' ? payload.version : workflow.version + 1;

  await workflow.save();
  return workflow;
}

async function duplicateWorkflow(ownerId, workflowId) {
  const workflow = await Workflow.findOne({ _id: workflowId, owner: ownerId });
  if (!workflow) return null;

  const copy = await Workflow.create({
    owner: ownerId,
    name: `${workflow.name} Copy`,
    description: workflow.description,
    status: 'draft',
    trigger: workflow.trigger,
    nodes: workflow.nodes,
    edges: workflow.edges,
    tags: workflow.tags,
    version: 1
  });

  return copy;
}

async function deleteWorkflow(ownerId, workflowId) {
  const result = await Workflow.deleteOne({ _id: workflowId, owner: ownerId });
  return result.deletedCount > 0;
}

module.exports = {
  listWorkflows,
  getDashboardMetrics,
  createWorkflow,
  getWorkflowById,
  updateWorkflow,
  duplicateWorkflow,
  deleteWorkflow,
  generateWorkflowFromPrompt
};
