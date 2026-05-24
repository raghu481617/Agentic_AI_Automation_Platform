const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const config = require('./index');

let memoryServer = null;

async function connect() {
  if (config.mongoUri) {
    await mongoose.connect(config.mongoUri, { dbName: 'agentflow' });
    console.log('Connected to MongoDB:', config.mongoUri);
    return;
  }

  console.log('MONGO_URI not provided — starting in-memory MongoDB');
  memoryServer = await MongoMemoryServer.create();
  const uri = memoryServer.getUri();
  await mongoose.connect(uri, { dbName: 'agentflow' });
  console.log('Connected to in-memory MongoDB');
}

async function disconnect() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

module.exports = { connect, disconnect };
