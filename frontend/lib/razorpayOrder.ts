import { NextResponse } from "next/server";
import { requestBackendRazorpayOrder } from "@/src/api/paymentApi";

export async function createRazorpayOrder(req: Request, moduleName = "Razorpay") {
  try {
    const body = await req.json();
    const { amount, amountInPaise, bookingId } = body;
    const orderAmount = typeof amountInPaise === "number" ? amountInPaise : amount;
    const authorization = req.headers.get("authorization");

    if (!bookingId || typeof bookingId !== "string") {
      return NextResponse.json(
        { error: "Booking ID is required for order creation" },
        { status: 400 }
      );
    }

    if (
      typeof orderAmount !== "number" ||
      !Number.isFinite(orderAmount) ||
      orderAmount <= 0
    ) {
      return NextResponse.json(
        { error: "A valid amount is required for order creation" },
        { status: 400 }
      );
    }

    const { payload, response } = await requestBackendRazorpayOrder(body, authorization);

    if (!response.ok) {
      const message =
        payload?.error?.message ??
        payload?.message ??
        payload?.data?.message ??
        "Order creation failed";

      console.error(`${moduleName} backend order creation request failed.`, {
        bookingId,
        response: payload,
        status: response.status,
      });
      return NextResponse.json(
        { error: Array.isArray(message) ? message[0] : message },
        { status: response.status }
      );
    }

    const data = payload?.data ?? payload;

    return NextResponse.json({
      amount: data.amount,
      currency: data.currency,
      keyId: data.keyId,
      orderId: data.orderId ?? data.id,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Order creation failed";
    console.error(`Unexpected ${moduleName} order creation error.`, error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
