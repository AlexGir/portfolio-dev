import { Router } from 'express';
import { buildHealthReport, type HealthMeta } from './health.service.js';

/**
 * `GET /health` — 200 when the payload can be built, so uptime probes can rely
 * on the status code alone.
 */
export function healthRouter(meta: HealthMeta): Router {
  const router = Router();

  router.get('/health', (_req, res, next) => {
    try {
      res.status(200).json(buildHealthReport(meta));
    } catch (error) {
      next(error);
    }
  });

  return router;
}
