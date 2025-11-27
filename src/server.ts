import app from "./app";
import env from "./config";
import logger from "./utils/logger";
import db from "./db";
import cluster from "cluster";
import os from "os";

const numCPUs = os.cpus().length;

const startServer = async () => {
  if (cluster.isPrimary && env.NODE_ENV === "production") {
    logger.info(`Primary ${process.pid} is running`);

    // Fork workers
    for (let i = 0; i < numCPUs; i++) {
      cluster.fork();
    }

    cluster.on("exit", (worker, code, signal) => {
      logger.warn(`Worker ${worker.process.pid} died. Restarting...`);
      cluster.fork();
    });
  } else {
    try {
      // Check DB connection before starting
      await db.raw("SELECT 1");

      if (cluster.isWorker) {
        logger.info(`Worker ${process.pid} connected to DB`);
      } else {
        logger.info("Database connected successfully");
      }

      app.listen(env.PORT, () => {
        logger.info(
          `Server running on port ${env.PORT} in ${env.NODE_ENV} mode (PID: ${process.pid})`
        );
      });
    } catch (error) {
      logger.error(error, "Failed to start server");
      process.exit(1);
    }
  }
};

startServer();

// Graceful Shutdown
const shutdown = async () => {
  logger.info(`Shutting down server (PID: ${process.pid})...`);
  await db.destroy();
  process.exit(0);
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
