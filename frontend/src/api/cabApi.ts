import { api } from "./apiClient";
import { requestCabRazorpayOrder, type RazorpayOrderRequest } from "./paymentApi";

function toQueryString(query: URLSearchParams | string) {
  return typeof query === "string" ? query : query.toString();
}

export function searchCabs<TResponse>(query: URLSearchParams | string) {
  return api.get<TResponse>(`/cabs/search?${toQueryString(query)}`);
}

export function createCab<TPayload, TResponse = unknown>(payload: TPayload) {
  return api.post<TResponse>("/cabs", payload);
}

export function createCabRazorpayOrder(payload: RazorpayOrderRequest, token: string | null) {
  return requestCabRazorpayOrder(payload, token);
}
