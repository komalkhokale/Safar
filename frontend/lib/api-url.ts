const DEFAULT_API_ORIGIN = "http://localhost:4000";
const API_PREFIX = "/api";

function trimTrailingSlashes(value: string) {
  return value.replace(/\/+$/, "");
}

export function getApiBaseUrl() {
  const configuredBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL ??
    process.env.NEXT_PUBLIC_BACKEND_URL ??
    DEFAULT_API_ORIGIN;
  const normalizedBaseUrl = trimTrailingSlashes(configuredBaseUrl.trim());

  if (normalizedBaseUrl.endsWith(API_PREFIX)) {
    return normalizedBaseUrl;
  }

  return `${normalizedBaseUrl}${API_PREFIX}`;
}

export function normalizeApiPath(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (normalizedPath === API_PREFIX) {
    return "/";
  }

  if (normalizedPath.startsWith(`${API_PREFIX}/`)) {
    return normalizedPath.slice(API_PREFIX.length);
  }

  return normalizedPath;
}

export function buildApiUrl(path: string) {
  return `${getApiBaseUrl()}${normalizeApiPath(path)}`;
}
