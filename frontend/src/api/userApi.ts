import { api } from "./apiClient";

export function getUserProfile<TResponse>() {
  return api.get<TResponse>("/auth/me");
}

export function updateUserProfile<TResponse = unknown>(payload: unknown) {
  return api.put<TResponse>("/user/me", payload);
}

export function getMyBookings<TResponse>() {
  return api.get<TResponse>("/bookings/my");
}

export function cancelBooking<TResponse>(bookingId: string) {
  return api.put<TResponse>(`/bookings/${bookingId}/cancel`);
}
