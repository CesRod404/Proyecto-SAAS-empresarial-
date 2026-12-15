import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';

const app = createApp();

const server = app.listen(env.API_PORT, () => {
  logger.info(
    {
      port: env.API_PORT,
      env: env.NODE_ENV,
      docsUrl: `http://localhost:${env.API_PORT}${env.API_PREFIX}/docs`,
    },
    'NexoBusiness API server started',
  );
});

function gracefulShutdown(signal: string): void {
  logger.info({ signal }, 'Received shutdown signal, closing HTTP server');
  server.close((err) => {
    if (err) {
      logger.error({ err }, 'Error while closing HTTP server');
      process.exit(1);
    }
    logger.info('HTTP server closed cleanly');
    process.exit(0);
  });
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
