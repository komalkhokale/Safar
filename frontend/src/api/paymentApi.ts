import { api, apiRequest, buildApiUrl, getToken } from "./apiClient";

const AUTH_TOKEN_STORAGE_KEY = "token";

export type RazorpayOrderRequest = {
  amount?: number;
  amountInPaise?: number;
  bookingId: string;
  currency?: string;
};

export type ConfirmRazorpayBookingPayload = {
  bookingType: "flight" | "hotel" | "train" | "cab";
  bookingId?: string;
  referenceId: string;
  totalAmount: number;
  travellerDetails?: Record<string, unknown>[];
  contactDetails?: Record<string, unknown>;
  flightDetails?: {
    flightNumber: string;
    airline: string;
    origin: string;
    destination: string;
    departureTime: string;
    arrivalTime: string;
    price: number;
    totalSeats: number;
    availableSeats: number;
    classType: string;
  };
  trainDetails?: {
    trainNumber: string;
    name: string;
    origin: string;
    destination: string;
    departureTime: string;
    arrivalTime: string;
    price: number;
    totalSeats: number;
    availableSeats: number;
    classType: string;
  };
  cabDetails?: {
    cabType: string;
    baseFare: number;
    perKmRate: number;
    originCity: string;
    destinationCity: string;
    isAvailable?: boolean;
  };
  hotelDetails?: {
    name: string;
    description: string;
    address: string;
    city: string;
    state: string;
    country: string;
    starRating: number;
    amenities: string[];
    images: string[];
    isActive?: boolean;
  };
  method: "razorpay";
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

export type ConfirmedRazorpayBooking = {
  booking: {
    id: string;
  };
  payment: {
    id: string;
  };
};

function getBrowserToken() {
  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
}

function getAuthToken(token?: string | null) {
  return token || getBrowserToken() || getToken();
}

function getAuthorizationHeader(token?: string | null) {
  const authToken = getAuthToken(token);
  return authToken ? `Bearer ${authToken}` : null;
}

function getAuthHeaders(token?: string | null): Record<string, string> {
  const authorization = getAuthorizationHeader(token);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (authorization) {
    headers.Authorization = authorization;
  }

  return headers;
}

export function createBooking<TResponse>(payload: {
  bookingType: string;
  referenceId: string;
  totalAmount: number;
}, token?: string | null) {
  return apiRequest<TResponse>("/bookings", {
    method: "POST",
    headers: getAuthHeaders(token),
    body: payload,
  });
}

export function confirmRazorpayBooking(
  payload: ConfirmRazorpayBookingPayload,
  token?: string | null
) {
  return apiRequest<ConfirmedRazorpayBooking>("/bookings/confirm-razorpay", {
    method: "POST",
    headers: getAuthHeaders(token),
    body: payload,
  });
}

export function initiatePayment<TResponse = unknown>(payload: {
  bookingId: string;
  amount: number;
  method: string;
}) {
  return api.post<TResponse>("/payments/initiate", payload);
}

export function applyOffer<TResponse>(payload: {
  code: string;
  bookingAmount: number;
}) {
  return api.post<TResponse>("/offers/apply", payload);
}

export function getTravelDeals<TResponse>() {
  return api.get<TResponse>("/offers/travel-deals");
}

function requestLocalRazorpayOrder(
  endpoint: string,
  payload: RazorpayOrderRequest,
  token: string | null
) {
  return fetch(endpoint, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify(payload),
  });
}

export function requestFlightRazorpayOrder(payload: RazorpayOrderRequest, token: string | null) {
  return requestLocalRazorpayOrder("/api/razorpay/create-order", payload, token);
}

export function requestHotelRazorpayOrder(payload: RazorpayOrderRequest, token: string | null) {
  return requestLocalRazorpayOrder("/api/razorpay-hotel", payload, token);
}

export function requestTrainRazorpayOrder(payload: RazorpayOrderRequest, token: string | null) {
  return requestLocalRazorpayOrder("/api/razorpay-train", payload, token);
}

export function requestCabRazorpayOrder(payload: RazorpayOrderRequest, token: string | null) {
  return requestLocalRazorpayOrder("/api/razorpay-cab", payload, token);
}

export async function requestBackendRazorpayOrder(
  body: Record<string, unknown>,
  authorization?: string | null
) {
  const resolvedAuthorization = authorization || getAuthorizationHeader();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (resolvedAuthorization) {
    headers.Authorization = resolvedAuthorization;
  }

  const response = await fetch(buildApiUrl("/payments/razorpay-order"), {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  const payload = await response.json().catch(() => null);

  return { payload, response };
}

export function notifyPaymentWebhook(payload: Record<string, unknown>) {
  return fetch(buildApiUrl("/payments/webhook"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}
