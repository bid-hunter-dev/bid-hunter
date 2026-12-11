import { NextResponse } from "next/server";
import { verifyPayment, PORTONE_API_SECRET, PORTONE_WEBHOOK_SECRET } from "../../../lib/payment";
import { supabase } from "../../../lib/supabase";

export async function POST(request: Request) {
  if (!PORTONE_API_SECRET) {
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }

  const webhookId = request.headers.get("webhook-id");
  const webhookTimestamp = request.headers.get("webhook-timestamp");
  const webhookSignature = request.headers.get("webhook-signature");

  if (!webhookId || !webhookTimestamp || !webhookSignature) {
    return NextResponse.json({ error: "missing signature" }, { status: 401 });
  }

  if (PORTONE_WEBHOOK_SECRET) {
    const crypto = await import("node:crypto");
    const payload = `${webhookId}.${webhookTimestamp}.${await request.clone().text()}`;
    const secret = Buffer.from(PORTONE_WEBHOOK_SECRET.replace("whsec_", ""), "base64");
    const expected = crypto.createHmac("sha256", secret).update(payload).digest("base64");
    const signatures = webhookSignature.split(" ").map((s) => s.replace("v1,", ""));
    if (!signatures.includes(expected)) {
      return NextResponse.json({ error: "invalid signature" }, { status: 401 });
    }
  }

  const body = await request.json();
  const { type, data } = body;

  if (type === "Transaction.Paid") {
    try {
      const payment = await verifyPayment(data.paymentId);

      if (payment.status === "PAID") {
        const customData = payment.customData
          ? JSON.parse(payment.customData)
          : {};

        await supabase.from("subscriptions").upsert(
          {
            payment_id: data.paymentId,
            plan_id: customData.planId ?? "unknown",
            amount: payment.amount.total,
            status: "active",
            user_email: customData.email ?? null,
            company_name: customData.companyName ?? null,
            biz_number: customData.bizNumber ?? null,
            created_at: new Date().toISOString(),
          },
          { onConflict: "payment_id" },
        );
      }
    } catch (err) {
      console.error("웹훅 처리 오류:", err);
      return NextResponse.json({ error: "처리 실패" }, { status: 500 });
    }
  }

  if (type === "Transaction.Cancelled") {
    try {
      await supabase
        .from("subscriptions")
        .update({ status: "cancelled" })
        .eq("payment_id", data.paymentId);
    } catch (err) {
      console.error("웹훅 취소 처리 오류:", err);
    }
  }

  return NextResponse.json({ ok: true });
}
