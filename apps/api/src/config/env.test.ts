import { describe, expect, it } from 'vitest';
import { loadConfig } from './env.js';

const base = {
  WEB_ORIGIN: 'http://localhost:3000',
} satisfies NodeJS.ProcessEnv;

describe('loadConfig', () => {
  it('parses a complete environment and applies defaults', () => {
    const config = loadConfig(base);
    expect(config.NODE_ENV).toBe('development');
    expect(config.API_PORT).toBe(4000);
    expect(config.isProduction).toBe(false);
    expect(config.isTest).toBe(false);
  });

  it('coerces API_PORT and flags production', () => {
    const config = loadConfig({ ...base, NODE_ENV: 'production', API_PORT: '8080' });
    expect(config.API_PORT).toBe(8080);
    expect(config.isProduction).toBe(true);
  });

  it('is frozen', () => {
    expect(Object.isFrozen(loadConfig(base))).toBe(true);
  });

  it('throws a readable error naming the missing variable', () => {
    expect(() => loadConfig({})).toThrow(/Invalid environment configuration/);
    try {
      loadConfig({});
    } catch (error) {
      expect((error as Error).message).toContain('WEB_ORIGIN');
    }
  });

  it('rejects a non-URL WEB_ORIGIN', () => {
    expect(() => loadConfig({ WEB_ORIGIN: 'not-a-url' })).toThrow(/WEB_ORIGIN/);
  });

  it('keeps the contact variables optional so a deploy without Resend still boots', () => {
    const config = loadConfig(base);
    expect(config.RESEND_API_KEY).toBeUndefined();
    expect(config.CONTACT_TO_EMAIL).toBeUndefined();
  });

  it('treats an empty contact variable as absent, like a .env copied from the example', () => {
    // The real failure was not a missing variable but an empty one: the example
    // file ships `RESEND_API_KEY=`, and the API crash-looped on it in prod.
    const config = loadConfig({
      ...base,
      RESEND_API_KEY: '',
      CONTACT_FROM_EMAIL: '',
      CONTACT_TO_EMAIL: '',
    });
    expect(config.RESEND_API_KEY).toBeUndefined();
    expect(config.CONTACT_FROM_EMAIL).toBeUndefined();
    expect(config.CONTACT_TO_EMAIL).toBeUndefined();
  });

  it('falls back to the defaults when a defaulted variable is left empty', () => {
    const config = loadConfig({ ...base, NODE_ENV: '', API_PORT: '' });
    expect(config.NODE_ENV).toBe('development');
    expect(config.API_PORT).toBe(4000);
  });

  it('still rejects an empty WEB_ORIGIN, which has no fallback to fall back to', () => {
    expect(() => loadConfig({ WEB_ORIGIN: '' })).toThrow(/WEB_ORIGIN/);
  });

  it('rejects a malformed contact address when one is provided', () => {
    expect(() => loadConfig({ ...base, CONTACT_TO_EMAIL: 'nope' })).toThrow(/CONTACT_TO_EMAIL/);
  });
});
