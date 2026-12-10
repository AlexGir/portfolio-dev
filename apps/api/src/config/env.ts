import { z } from 'zod';

/**
 * Wraps a schema so that a variable which is present but empty counts as
 * absent, and its `.optional()` or `.default()` applies.
 *
 * `infra/prod.env.example` ships `RESEND_API_KEY=` with nothing after the sign,
 * so a `.env` copied from it hands the process an empty string, not
 * `undefined`. `.optional()` only ever accepts `undefined`, so that empty value
 * reached `.min(1)`, the API refused to start, and it crash-looped behind
 * Traefik, which answered 404 because the container never stayed up long enough
 * to be routed. That cost this site's first deployment an hour on
 * 10 December 2026.
 *
 * Collapsing `''` to `undefined` is what actually keeps the promise written
 * below: a deploy made before the Resend account exists boots, and answers 503
 * on `/contact` rather than taking the whole API down.
 */
function envValue<T extends z.ZodTypeAny>(schema: T) {
  return z.preprocess((value) => (value === '' ? undefined : value), schema);
}

/**
 * Schema for the process environment. Every variable the API needs is declared
 * here; the process refuses to start if one is missing or malformed
 * (see {@link loadConfig}).
 *
 * `WEB_ORIGIN` is deliberately left unwrapped: it is required and has no
 * fallback, so an empty value must fail loudly instead of looking absent.
 */
const envSchema = z.object({
  NODE_ENV: envValue(z.enum(['development', 'test', 'production']).default('development')),
  API_PORT: envValue(z.coerce.number().int().positive().default(4000)),
  /** Browser origin allowed by CORS (the web app). */
  WEB_ORIGIN: z.string().url(),
  /*
   * Contact form (Resend). Optional on purpose: a missing key must not take the
   * whole service down on a deploy that happens before the Resend account
   * exists. When they are absent, `POST /contact` answers 503 and the web form
   * falls back to a plain mailto link.
   */
  RESEND_API_KEY: envValue(z.string().min(1).optional()),
  CONTACT_FROM_EMAIL: envValue(z.string().email().optional()),
  CONTACT_TO_EMAIL: envValue(z.string().email().optional()),
});

export type AppConfig = Readonly<
  z.infer<typeof envSchema> & {
    readonly isProduction: boolean;
    readonly isTest: boolean;
  }
>;

/**
 * Parse and validate the environment into a typed, frozen config object.
 * @param env source variables, defaults to `process.env` (injectable for tests)
 * @throws if any required variable is missing or invalid, with a readable list
 */
export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = envSchema.safeParse(env);

  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid environment configuration:\n${issues}`);
  }

  return Object.freeze({
    ...parsed.data,
    isProduction: parsed.data.NODE_ENV === 'production',
    isTest: parsed.data.NODE_ENV === 'test',
  });
}
