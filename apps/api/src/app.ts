import express, { type Express } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { pinoHttp } from 'pino-http';
import { rateLimit } from 'express-rate-limit';
import type { AppConfig } from './config/env.js';
import { silentLogger, type Logger } from './lib/logger.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { healthRouter } from './modules/health/health.router.js';
import { contactRouter } from './modules/contact/contact.router.js';
import { createResendMailer, type Mailer } from './modules/contact/contact.service.js';

/** Builds the mail transport, or null when the contact form is not configured. */
function resolveMailer(config: AppConfig): Mailer | null {
  if (!config.RESEND_API_KEY || !config.CONTACT_FROM_EMAIL || !config.CONTACT_TO_EMAIL) {
    return null;
  }
  return createResendMailer({
    apiKey: config.RESEND_API_KEY,
    from: config.CONTACT_FROM_EMAIL,
    to: config.CONTACT_TO_EMAIL,
  });
}

export interface AppDependencies {
  config: AppConfig;
  logger?: Logger;
  /** Overrides the config-derived mail transport (tests). */
  mailer?: Mailer | null;
  /** Version string surfaced by `/health`; defaults to `0.0.0`. */
  version?: string;
}

/**
 * Build the Express application without binding a port. `src/index.ts` wires the
 * real dependencies and calls `listen`; tests call this directly with fakes.
 */
export function createApp(deps: AppDependencies): Express {
  const { config } = deps;
  const logger = deps.logger ?? silentLogger;
  const version = deps.version ?? '0.0.0';

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(cors({ origin: config.WEB_ORIGIN }));
  app.use(pinoHttp({ logger }));
  app.use(express.json({ limit: '32kb' }));

  app.use(healthRouter({ service: 'api', version }));

  // A portfolio inbox has no legitimate reason to receive more than a handful
  // of messages an hour from one address.
  app.use(
    rateLimit({
      windowMs: 60 * 60 * 1000,
      limit: 5,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
      skip: (req) => req.method !== 'POST' || req.path !== '/contact',
    }),
    contactRouter({ mailer: deps.mailer !== undefined ? deps.mailer : resolveMailer(config) }),
  );

  app.use(notFoundHandler);
  app.use(errorHandler(logger));

  return app;
}
