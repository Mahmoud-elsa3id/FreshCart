import { NextRequest, NextResponse } from "next/server";
import { onlinePayment } from "@/apis/payment/checkout.api";

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const { cartId, details, phone, city } = payload;

    if (!cartId || !details || !phone || !city) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const res = await onlinePayment(cartId, {
      details,
      phone,
      city,
    });

    return NextResponse.json(res);
  } catch (error: any) {
    console.error("checkout route error", error);
    return NextResponse.json(
      { error: error?.message ?? "Internal server error" },
      { status: 500 }
    );
  }
}
