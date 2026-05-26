import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getRazorpayCredentials } from "@/lib/razorpayCredentials";
import { notifyPaymentWebhook } from "@/src/api/paymentApi";

export async function POST(req: Request) {
  try {
    const { keySecret, source } = getRazorpayCredentials();
    const {
      paymentRecordId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingId,
    } = await req.json();

    if (!keySecret) {
      console.error("Razorpay verification failed because the key secret is missing.");
      return NextResponse.json(
        {
          error:
            "Missing Razorpay keys. Add RAZORPAY_KEY_SECRET to .env.local, then restart the Next.js app.",
        },
        { status: 500 }
      );
    }

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature ||
      !paymentRecordId
    ) {
      return NextResponse.json(
        { error: "Missing payment verification details" },
        { status: 400 }
      );
    }

    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      console.error("Razorpay signature verification failed.", {
        bookingId,
        paymentRecordId,
        razorpay_order_id,
        razorpay_payment_id,
        source,
      });
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    const webhookResponse = await notifyPaymentWebhook({
      bookingId,
      paymentId: paymentRecordId,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
    });

    const webhookPayload = await webhookResponse.json().catch(() => null);

    if (!webhookResponse.ok) {
      console.error("Backend payment webhook update failed.", {
        bookingId,
        paymentRecordId,
        response: webhookPayload,
        status: webhookResponse.status,
      });
      return NextResponse.json(
        { error: "Payment verified but backend confirmation failed" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      bookingId,
      orderId: razorpay_order_id,
      paymentRecordId,
      paymentId: razorpay_payment_id,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Payment verification failed";
    console.error("Unexpected Razorpay verification error.", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
