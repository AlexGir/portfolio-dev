import { describe, expect, it, vi } from 'vitest';
import { buildHealthReport } from './health.service.js';

const meta = {
  service: 'api',
  version: '1.2.3',
  now: () => new Date('2026-11-25T10:00:00.000Z'),
  uptimeSeconds: () => 42.9,
};

describe('buildHealthReport', () => {
  it('reports ok with the injected metadata', () => {
    expect(buildHealthReport(meta)).toEqual({
      status: 'ok',
      service: 'api',
      version: '1.2.3',
      uptimeSeconds: 42,
      timestamp: '2026-11-25T10:00:00.000Z',
    });
  });

  it('floors fractional uptime and never goes negative', () => {
    expect(buildHealthReport({ ...meta, uptimeSeconds: () => -5 }).uptimeSeconds).toBe(0);
  });

  it('uses the real clock by default', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2030-01-01T00:00:00.000Z'));
    const report = buildHealthReport({ service: 'api', version: '0.0.0' });
    expect(report.timestamp).toBe('2030-01-01T00:00:00.000Z');
    vi.useRealTimers();
  });
});
