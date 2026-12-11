import "server-only";

export const PORTONE_API_SECRET = process.env.PORTONE_API_SECRET ?? "";
export const PORTONE_WEBHOOK_SECRET = process.env.PORTONE_WEBHOOK_SECRET ?? "";

export const plans = {
  pro: {
    id: "pro",
    name: "프로",
    price: 9900,
    period: "월",
    description: "일 50건 조회, 점수+난이도 분석, 관심 공고 30건, 마감 알림",
  },
  max: {
    id: "max",
    name: "맥스",
    price: 19800,
    period: "월",
    description: "무제한 조회, AI 전체 분석, 업종별 리포트, 자격 요건 분석, 우선 지원",
  },
  enterprise: {
    id: "enterprise",
    name: "엔터프라이즈",
    price: 59000,
    period: "월",
    description: "맞춤 AI 모델, 팀 관리 (5인+), API 연동, 전담 매니저",
  },
} as const;

export type PlanId = keyof typeof plans;

export function getPlan(id: string) {
  return plans[id as PlanId] ?? null;
}

export async function verifyPayment(paymentId: string) {
  const res = await fetch(
    `https://api.portone.io/payments/${encodeURIComponent(paymentId)}`,
    {
      headers: { Authorization: `PortOne ${PORTONE_API_SECRET}` },
    },
  );
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`포트원 결제 조회 실패: ${res.status} ${body}`);
  }
  return res.json() as Promise<{
    id: string;
    status: string;
    amount: { total: number };
    method?: { type: string };
    customData?: string;
    orderName?: string;
  }>;
}
