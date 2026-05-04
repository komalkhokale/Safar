// /app/api/razorpay/create-order/route.ts
import Razorpay from "razorpay";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { amount, currency, bookingId } = await req.json();

    console.log("KEY_ID:", process.env.RAZORPAY_KEY_ID);       // undefined येतोय का?
    console.log("SECRET:", process.env.RAZORPAY_KEY_SECRET ? "exists" : "MISSING");
    console.log("Amount:", amount, "Currency:", currency);

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        { error: "Razorpay keys missing in .env" },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const order = await razorpay.orders.create({
      amount,
      currency,
      receipt: bookingId,
    });

    return NextResponse.json({ orderId: order.id });
  } catch (err: any) {
    console.error("Razorpay order error:", err);
    return NextResponse.json(
      { error: err.message || "Order creation failed" },
      { status: 500 }
    );
  }
}