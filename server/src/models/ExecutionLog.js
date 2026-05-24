const mongoose = require('mongoose');

const ExecutionLogSchema = new mongoose.Schema(
  {
    execution: { type: mongoose.Schema.Types.ObjectId, ref: 'Execution', required: true },
    workflow: { type: mongoose.Schema.Types.ObjectId, ref: 'Workflow', required: true },
    nodeId: { type: String, default: null },
    agent: { type: String, default: null },
    level: { type: String, enum: ['info', 'warning', 'error', 'success'], default: 'info' },
    eventType: { type: String, required: true },
    message: { type: String, required: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ExecutionLog', ExecutionLogSchema);
