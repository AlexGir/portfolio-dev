import { loadConfig } from './config/env.js';
import { createLogger } from './lib/logger.js';
import { createApp } from './app.js';

// Set by the package manager when started via `pnpm start` / `pnpm dev`.
const version = process.env.npm_package_version ?? '0.0.0';

const config = loadConfig();
const logger = createLogger({
  level: config.isProduction ? 'info' : 'debug',
  pretty: !config.isProduction && !config.isTest,
});

const app = createApp({ config, logger, version });

const server = app.listen(config.API_PORT, () => {
  logger.info({ port: config.API_PORT, env: config.NODE_ENV }, 'API listening');
});

function shutdown(signal: string): void {
  logger.info({ signal }, 'Shutting down');
  server.close(() => process.exit(0));
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
