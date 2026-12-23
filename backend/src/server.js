import { app } from './app.js';
import { config } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';

let server;
let shuttingDown = false;

async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.info(`${signal} received; closing the API.`);

  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await disconnectDatabase();
  process.exit(0);
}

async function start() {
  try {
    await connectDatabase();
    server = app.listen(config.PORT, () => {
      console.info(`Portfolio API listening on port ${config.PORT}.`);
    });
  } catch (error) {
    console.error('Could not start the API. Check MongoDB availability and MONGO_URI configuration.');
    console.error(`Startup error type: ${error.name}`);
    process.exitCode = 1;
  }
}

process.once('SIGINT', () => void shutdown('SIGINT'));
process.once('SIGTERM', () => void shutdown('SIGTERM'));

void start();
