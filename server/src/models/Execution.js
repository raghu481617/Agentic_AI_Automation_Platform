const mongoose = require('mongoose');

const ExecutionSchema = new mongoose.Schema(
  {
    workflow: { type: mongoose.Schema.Types.ObjectId, ref: 'Workflow', required: true },
    workflowSnapshot: { type: mongoose.Schema.Types.Mixed, required: true },
    status: {
      type: String,
      enum: ['PENDING', 'RUNNING', 'COMPLETED', 'FAILED', 'RETRYING', 'PAUSED', 'CANCELLED'],
      default: 'PENDING'
    },
    input: { type: mongoose.Schema.Types.Mixed, default: {} },
    output: { type: mongoose.Schema.Types.Mixed, default: {} },
    error: { type: mongoose.Schema.Types.Mixed, default: null },
    duration: { type: Number, default: 0 },
    retryCount: { type: Number, default: 0 },
    currentNode: { type: String, default: null },
    currentAgent: { type: String, default: null },
    startedAt: { type: Date },
    completedAt: { type: Date },
    langGraph: { type: String, enum: ['available', 'not-installed'], default: 'not-installed' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Execution', ExecutionSchema);
