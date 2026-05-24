const mongoose = require('mongoose');

const IntegrationSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    provider: {
      type: String,
      enum: ['gmail', 'slack', 'discord', 'google-sheets', 'openrouter', 'gemini'],
      required: true
    },
    status: { type: String, enum: ['connected', 'disconnected', 'error'], default: 'disconnected' },
    connectedAt: { type: Date },
    lastError: { type: String, default: '' },
    scopes: { type: [String], default: [] },
    accessTokenEncrypted: { type: String, default: '' },
    refreshTokenEncrypted: { type: String, default: '' },
    tokenExpiresAt: { type: Date },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

IntegrationSchema.index({ owner: 1, provider: 1 }, { unique: true });

module.exports = mongoose.model('Integration', IntegrationSchema);
