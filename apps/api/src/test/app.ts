import type { Express } from 'express';
import type { AppConfig } from '../config/env.js';
import { createApp } from '../app.js';
import type { Mailer } from '../modules/contact/contact.service.js';

/** A complete, frozen config for integration tests. */
export function testConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  return Object.freeze({
    NODE_ENV: 'test',
    API_PORT: 0,
    WEB_ORIGIN: 'http://localhost:3000',
    isProduction: false,
    isTest: true,
    ...overrides,
  }) as AppConfig;
}

export interface IntegrationAppOptions {
  config?: Partial<AppConfig>;
  /** `null` exercises the "contact form not configured" path. */
  mailer?: Mailer | null;
}

export function createIntegrationApp({ config, mailer }: IntegrationAppOptions = {}): Express {
  return createApp({
    config: testConfig(config),
    version: 'test',
    ...(mailer !== undefined ? { mailer } : {}),
  });
}
