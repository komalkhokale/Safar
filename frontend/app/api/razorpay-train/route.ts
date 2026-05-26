import { createRazorpayOrder } from "@/lib/razorpayOrder";

export async function POST(req: Request) {
  return createRazorpayOrder(req, "Train Razorpay");
}
