import { api } from "./apiClient";

function toQueryString(query: URLSearchParams | string) {
  return typeof query === "string" ? query : query.toString();
}

export function searchHotels<TResponse>(query: URLSearchParams | string) {
  return api.get<TResponse>(`/hotels/search?${toQueryString(query)}`);
}

export function getHotel<TResponse>(hotelId: string) {
  return api.get<TResponse>(`/hotels/${hotelId}`);
}

export function getHotelRooms<TResponse>(hotelId: string) {
  return api.get<TResponse>(`/hotels/${hotelId}/rooms`);
}

export function getHotelReviews<TResponse>(hotelId: string) {
  return api.get<TResponse>(`/reviews/hotel/${hotelId}`);
}
