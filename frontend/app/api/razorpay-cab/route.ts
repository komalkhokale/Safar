import { createRazorpayOrder } from "@/lib/razorpayOrder";

export async function POST(req: Request) {
  return createRazorpayOrder(req, "Cab Razorpay");
}
