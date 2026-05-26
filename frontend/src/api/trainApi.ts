import { requestTrainRazorpayOrder, type RazorpayOrderRequest } from "./paymentApi";

export function createTrainRazorpayOrder(payload: RazorpayOrderRequest, token: string | null) {
  return requestTrainRazorpayOrder(payload, token);
}
