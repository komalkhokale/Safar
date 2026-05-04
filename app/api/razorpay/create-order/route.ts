import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    return NextResponse.json({
      received: body,
      key: process.env.RAZORPAY_KEY_ID ?? "MISSING",
      secret: process.env.RAZORPAY_KEY_SECRET ? "EXISTS" : "MISSING",
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}