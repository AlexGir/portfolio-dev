import { env } from './env';

/** Thrown for any non-2xx response from the API. */
export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(status: number, message: string, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, 'headers'> {
  headers?: Record<string, string>;
}

interface ErrorEnvelope {
  error?: { code?: string; message?: string };
}

/**
 * Fetch JSON from the API.
 *
 * No `credentials: 'include'`: this site has no authenticated area, nothing
 * sets a cookie, and asking for credentials on a cross-origin request would
 * require the API to answer `Access-Control-Allow-Credentials` or the browser
 * would discard an otherwise valid response.
 */
export async function apiFetch<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { headers, ...rest } = options;

  const response = await fetch(`${env.apiUrl}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...rest,
  });

  const isJson = response.headers.get('content-type')?.includes('application/json') ?? false;
  const body: unknown = isJson ? await response.json() : null;

  if (!response.ok) {
    const envelope = (body ?? {}) as ErrorEnvelope;
    throw new ApiError(
      response.status,
      envelope.error?.message ?? response.statusText,
      envelope.error?.code,
    );
  }

  return body as T;
}
