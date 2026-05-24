const mongoose = require('mongoose');

const NodeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: { type: String, required: true },
    position: {
      x: { type: Number, required: true },
      y: { type: Number, required: true }
    },
    data: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { _id: false }
);

const EdgeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    source: { type: String, required: true },
    target: { type: String, required: true },
    label: { type: String }
  },
  { _id: false }
);

const WorkflowSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'active', 'paused', 'archived'], default: 'draft' },
    trigger: { type: mongoose.Schema.Types.Mixed, default: {} },
    nodes: { type: [NodeSchema], default: [] },
    edges: { type: [EdgeSchema], default: [] },
    tags: { type: [String], default: [] },
    version: { type: Number, default: 1 },
    lastExecutionAt: { type: Date },
    executionCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

WorkflowSchema.index({ owner: 1, name: 1 });

module.exports = mongoose.model('Workflow', WorkflowSchema);
