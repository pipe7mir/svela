import {
  checkClientRateLimit,
  clearClientCache,
  deduplicateGet,
  getCachedResponse,
  setCachedResponse,
} from './request-guard';

import type { z } from 'zod';

const DEFAULT_API_URL = 'http://localhost:3001';
const HTTP_UNAUTHORIZED = 401;
const HTTP_NO_CONTENT = 204;

export function getApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL ?? DEFAULT_API_URL;
}

export class ApiError extends Error {
  public readonly statusCode: number;

  public constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

let memoryAccessToken: string | null = null;

export function setAccessToken(token: string | null): void {
  memoryAccessToken = token;
}

export function getAccessToken(): string | null {
  return memoryAccessToken;
}

async function tryRefreshToken(): Promise<boolean> {
  try {
    const res = await fetch(`${getApiUrl()}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    });
    if (!res.ok) {
      setAccessToken(null);
      return false;
    }
    const data = (await res.json()) as { accessToken?: string };
    if (data.accessToken) {
      setAccessToken(data.accessToken);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export interface ApiFetchOptions<T> {
  path: string;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  schema?: z.ZodType<T>;
  tags?: string[];
  revalidate?: number;
  auth?: boolean;
}

function buildHeaders(hasJsonBody: boolean, auth?: boolean): Record<string, string> {
  const headers: Record<string, string> = {};
  if (hasJsonBody) {
    headers['content-type'] = 'application/json';
  }
  if (auth && memoryAccessToken) {
    headers.authorization = `Bearer ${memoryAccessToken}`;
  }
  return headers;
}

function buildNextInit<T>(options: ApiFetchOptions<T>): Record<string, unknown> {
  if (!options.tags && options.revalidate === undefined) {
    return {};
  }
  return {
    next: {
      ...(options.tags ? { tags: options.tags } : {}),
      ...(options.revalidate !== undefined ? { revalidate: options.revalidate } : {}),
    },
  };
}

function buildRequestInit<T>(options: ApiFetchOptions<T>): RequestInit {
  const isFormData = options.body instanceof FormData;
  const hasJsonBody = options.body !== undefined && !isFormData;
  const body = isFormData ? (options.body as FormData) : JSON.stringify(options.body);

  return {
    method: options.method ?? 'GET',
    headers: buildHeaders(hasJsonBody, options.auth),
    ...(options.auth ? { credentials: 'include' as const } : {}),
    ...buildNextInit(options),
    ...(options.body !== undefined ? { body } : {}),
  };
}

async function parseApiResponse<T>(response: Response, schema?: z.ZodType<T>): Promise<T> {
  if (!response.ok) {
    const errBody = (await response.json().catch(() => ({}))) as { message?: string };
    throw new ApiError(response.status, errBody.message ?? `Error ${String(response.status)}`);
  }
  if (response.status === HTTP_NO_CONTENT) {
    return undefined as T;
  }
  const json: unknown = await response.json();
  return schema ? schema.parse(json) : (json as T);
}

function redirectIfUnauthorized<T>(status: number, options: ApiFetchOptions<T>): void {
  if (status === HTTP_UNAUTHORIZED && options.auth && options.path !== '/auth/login' && typeof window !== 'undefined') {
    document.cookie = 'sv_admin_session=; path=/admin; max-age=0';
    window.location.href = '/admin/login';
  }
}

async function executeFetch<T>(options: ApiFetchOptions<T>): Promise<T> {
  if (!checkClientRateLimit()) {
    throw new ApiError(429, 'Demasiadas consultas en poco tiempo. Espera unos segundos.');
  }
  const url = `${getApiUrl()}${options.path}`;
  let response = await fetch(url, buildRequestInit(options));

  if (response.status === HTTP_UNAUTHORIZED && options.auth && (await tryRefreshToken())) {
    response = await fetch(url, buildRequestInit(options));
  }
  redirectIfUnauthorized(response.status, options);
  return parseApiResponse(response, options.schema);
}

export async function apiFetch<T>(options: ApiFetchOptions<T>): Promise<T> {
  const method = options.method ?? 'GET';
  if (method !== 'GET') {
    clearClientCache();
    return executeFetch(options);
  }
  const cacheKey = `${options.auth ? 'auth' : 'pub'}:${options.path}`;
  if (!options.auth) {
    const cached = getCachedResponse(cacheKey);
    if (cached !== null) {
      return cached as T;
    }
  }
  const data = await deduplicateGet(cacheKey, () => executeFetch(options));
  if (!options.auth) {
    setCachedResponse(cacheKey, data);
  }
  return data;
}
