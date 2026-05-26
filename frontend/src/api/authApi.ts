import { api } from "./apiClient";

export function sendOtp<TResponse>(payload: { phone: string }) {
  return api.post<TResponse>("/auth/send-otp", payload);
}

export function verifyOtp<TResponse>(payload: { phone: string; otp: string }) {
  return api.post<TResponse>("/auth/verify-otp", payload);
}

export function loginUser<TResponse>(payload: { email: string; password: string }) {
  return api.post<TResponse>("/auth/login", payload);
}

export function registerUser<TResponse>(payload: {
  name: string;
  email: string;
  phone: string;
  password: string;
}) {
  return api.post<TResponse>("/auth/register", payload);
}

export function getCurrentUser<TResponse>() {
  return api.get<TResponse>("/auth/me");
}
