import { getToken as getStoredToken, logout } from '@/lib/auth';
import { buildApiUrl, normalizeApiPath } from '@/lib/api-url';

export { getApiBaseUrl, buildApiUrl } from '@/lib/api-url';

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

const PUBLIC_AUTH_PATHS = new Set([
  '/auth/admin/login',
  '/auth/login',
  '/auth/register',
  '/auth/send-otp',
  '/auth/verify-otp'
]);

export function getToken() {
  return getStoredToken();
}

export function setToken(token: string) {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.setItem('token', token);
}

export function clearToken() {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

async function parseResponse<T>(
  response: Response,
  options: { hadAuthToken: boolean }
): Promise<T> {
  const payload = await response.json().catch(() => null);

  if (response.status === 401 && options.hadAuthToken && typeof window !== 'undefined') {
    logout();
    throw new Error('Session expired');
  }

  if (!response.ok) {
    const message =
      payload?.error?.message ??
      payload?.message ??
      payload?.data?.message ??
      'Something went wrong';

    throw new Error(Array.isArray(message) ? message[0] : message);
  }

  return (payload?.data ?? payload) as T;
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}) {
  const requestPath = normalizeApiPath(path);
  const token = getToken();
  const shouldAttachToken = !!token && !PUBLIC_AUTH_PATHS.has(requestPath);
  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type') && options.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  if (shouldAttachToken) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(buildApiUrl(requestPath), {
    ...options,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined
  });

  return parseResponse<T>(response, { hadAuthToken: shouldAttachToken });
}

export const api = {
  get: <T>(path: string) => apiRequest<T>(path),
  post: <T>(path: string, body?: unknown) => apiRequest<T>(path, { method: 'POST', body }),
  put: <T>(path: string, body?: unknown) => apiRequest<T>(path, { method: 'PUT', body }),
  delete: <T>(path: string) => apiRequest<T>(path, { method: 'DELETE' })
};
