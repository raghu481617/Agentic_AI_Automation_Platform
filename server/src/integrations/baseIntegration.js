class BaseIntegration {
  constructor(provider) {
    this.provider = provider;
  }

  getStatus() {
    return { provider: this.provider, connected: false, status: 'disconnected' };
  }

  async startOAuth() {
    throw new Error('NOT_IMPLEMENTED');
  }

  async handleCallback() {
    throw new Error('NOT_IMPLEMENTED');
  }
}

module.exports = BaseIntegration;
