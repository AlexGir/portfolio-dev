import { healthResponseSchema, type HealthResponse } from '@devfolio/shared';

export interface HealthMeta {
  service: string;
  version: string;
  /** Injectable clock, defaults to `Date`. */
  now?: () => Date;
  /** Injectable uptime source in seconds, defaults to `process.uptime`. */
  uptimeSeconds?: () => number;
}

/**
 * Build the `/health` payload.
 *
 * This API has no datastore, so there is nothing to probe behind the process
 * itself: if the handler runs, the service is up. The shared schema still keeps
 * `degraded` / `down` in the enum so a future dependency can report them
 * without a breaking change on the client side.
 */
export function buildHealthReport(meta: HealthMeta): HealthResponse {
  const now = meta.now ?? (() => new Date());
  const uptime = meta.uptimeSeconds ?? (() => process.uptime());

  return healthResponseSchema.parse({
    status: 'ok',
    service: meta.service,
    version: meta.version,
    uptimeSeconds: Math.max(0, Math.floor(uptime())),
    timestamp: now().toISOString(),
  });
}
