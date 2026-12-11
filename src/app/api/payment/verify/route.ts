import { NextResponse } from "next/server";
import { getPlan, verifyPayment, PORTONE_API_SECRET } from "../../../lib/payment";
import { supabase } from "../../../lib/supabase";

export async function POST(request: Request) {
  if (!PORTONE_API_SECRET) {
    return NextResponse.json(
      { error: "결제 설정이 완료되지 않았습니다." },
      { status: 503 },
    );
  }

  const body = await request.json();
  const { paymentId, planId } = body;

  if (typeof paymentId !== "string" || typeof planId !== "string") {
    return NextResponse.json(
      { error: "잘못된 요청입니다." },
      { status: 400 },
    );
  }

  const plan = getPlan(planId);
  if (!plan) {
    return NextResponse.json(
      { error: "존재하지 않는 요금제입니다." },
      { status: 400 },
    );
  }

  try {
    const payment = await verifyPayment(paymentId);

    if (payment.status !== "PAID") {
      return NextResponse.json(
        { error: "결제가 완료되지 않았습니다.", status: payment.status },
        { status: 400 },
      );
    }

    const expectedAmount = plan.price + Math.round(plan.price * 0.1);
    if (payment.amount.total !== expectedAmount) {
      return NextResponse.json(
        {
          error: "결제 금액이 일치하지 않습니다.",
          expected: expectedAmount,
          actual: payment.amount.total,
        },
        { status: 400 },
      );
    }

    // Store subscription record
    const customData = payment.customData
      ? JSON.parse(payment.customData)
      : {};

    const { error: dbError } = await supabase.from("subscriptions").insert({
      payment_id: paymentId,
      plan_id: planId,
      amount: payment.amount.total,
      status: "active",
      user_email: customData.email ?? null,
      company_name: customData.companyName ?? null,
      biz_number: customData.bizNumber ?? null,
      created_at: new Date().toISOString(),
    });

    if (dbError) {
      console.error("구독 정보 저장 실패:", dbError);
    }

    return NextResponse.json({ success: true, paymentId });
  } catch (err) {
    console.error("결제 검증 오류:", err);
    return NextResponse.json(
      { error: "결제 검증에 실패했습니다." },
      { status: 500 },
    );
  }
}
