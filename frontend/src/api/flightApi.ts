import { api } from "./apiClient";

function toQueryString(query: URLSearchParams | string) {
  return typeof query === "string" ? query : query.toString();
}

export function searchFlights<TResponse>(query: URLSearchParams | string) {
  return api.get<TResponse>(`/flights/search?${toQueryString(query)}`);
}
