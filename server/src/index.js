const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const cors = require("cors");
const net = require("net");
const config = require("./config");
const db = require("./config/db");

const healthRoutes = require("./routes/health");
const authRoutes = require("./routes/auth");
const protectedRoutes = require("./routes/protected");
const workflowRoutes = require("./routes/workflows");
const executionRoutes = require("./routes/executions");
const integrationRoutes = require("./routes/integrations");

let server;
let shuttingDown = false;

function ensurePortAvailable(port) {
  return new Promise((resolve, reject) => {
    const tester = net.createServer()
      .once('error', (err) => {
        tester.close();
        reject(err);
      })
      .once('listening', () => {
        tester.close(() => resolve());
      })
      .listen(port);
  });
}

async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;

  try {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    await db.disconnect();
  } catch (err) {
    console.error('Failed during shutdown', err);
  }

  if (signal === 'SIGUSR2') {
    process.kill(process.pid, 'SIGUSR2');
    return;
  }

  process.exit(0);
}

async function start() {
  try {
    await ensurePortAvailable(config.port);
  } catch (err) {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${config.port} is already in use. Stop the existing backend process or change PORT in .env.`);
      process.exit(1);
    }

    throw err;
  }

  await db.connect();

  const app = express();
  app.use(helmet());
  app.use(morgan("dev"));
  app.use(compression());
  app.use(express.json());
  app.use(cors({ origin: config.clientUrl }));

  app.use(healthRoutes);
  app.use(authRoutes);
  app.use(protectedRoutes);
  app.use(workflowRoutes);
  app.use(executionRoutes);
  app.use(integrationRoutes);

  app.use((err, req, res, next) => {
    if (err && err.name === "ValidationError") {
      return res.status(400).json({
        error: "VALIDATION_ERROR",
        details: Object.values(err.errors).map((item) => ({
          path: item.path,
          message: item.message,
        })),
      });
    }
    console.error(err);
    res.status(500).json({ error: "SERVER_ERROR" });
  });

  const port = config.port;
  server = app.listen(port, () => console.log(`Server listening on port ${port}`));

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Stop the existing process or change PORT in .env.`);
      process.exit(1);
    }

    throw err;
  });

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGUSR2', () => shutdown('SIGUSR2'));
}

start().catch((err) => {
  console.error("Failed to start server", err);
  process.exit(1);
});
