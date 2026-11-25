import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { healthResponseSchema } from '@devfolio/shared';
import { createIntegrationApp } from '../../test/app.js';

describe('GET /health', () => {
  it('returns 200 and a payload matching the shared schema', async () => {
    const res = await request(createIntegrationApp()).get('/health');

    expect(res.status).toBe(200);
    const body = healthResponseSchema.parse(res.body);
    expect(body.status).toBe('ok');
    expect(body.service).toBe('api');
    expect(body.version).toBe('test');
  });

  it('answers 404 in the shared error shape on an unknown route', async () => {
    const res = await request(createIntegrationApp()).get('/nope');

    expect(res.status).toBe(404);
    expect(res.body).toMatchObject({ error: expect.any(Object) });
  });
});
