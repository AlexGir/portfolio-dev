import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, apiFetch } from './api';

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'content-type': 'application/json' },
    ...init,
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('apiFetch', () => {
  it('returns the parsed JSON body on success', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ status: 'sent' }));
    vi.stubGlobal('fetch', fetchMock);

    const data = await apiFetch<{ status: string }>('/contact');
    expect(data).toEqual({ status: 'sent' });
  });

  it('sends a JSON content-type', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({}));
    vi.stubGlobal('fetch', fetchMock);

    await apiFetch('/health');

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect((init.headers as Record<string, string>)['Content-Type']).toBe('application/json');
  });

  it('never asks for credentials: the API does not allow them and the response would be discarded', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({}));
    vi.stubGlobal('fetch', fetchMock);

    await apiFetch('/health');

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(init.credentials).toBeUndefined();
  });

  it('throws ApiError carrying the status, message and code from the envelope', async () => {
    const fetchMock = vi.fn().mockImplementation(() =>
      Promise.resolve(
        jsonResponse(
          {
            error: {
              code: 'contact_unavailable',
              message: "Le formulaire de contact n'est pas configuré sur ce serveur.",
            },
          },
          { status: 503 },
        ),
      ),
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(apiFetch('/contact')).rejects.toBeInstanceOf(ApiError);
    await expect(apiFetch('/contact')).rejects.toMatchObject({
      status: 503,
      code: 'contact_unavailable',
    });
  });

  it('falls back to the status text when there is no JSON body', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 500, statusText: 'Server Error' }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(apiFetch('/x')).rejects.toMatchObject({ status: 500, message: 'Server Error' });
  });
});
