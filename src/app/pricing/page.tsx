import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "요금제",
  description:
    "BID HUNTER 요금제를 확인하세요. 무료 체험, 프로, 맥스, 엔터프라이즈 플랜을 제공합니다.",
  alternates: { canonical: "/pricing" },
};

const plans = [
  {
    name: "무료 체험",
    price: "0",
    period: "14일",
    description: "BID HUNTER를 처음 시작하는 분께 추천합니다.",
    features: [
      "일 10건 공고 조회",
      "기본 AI 분석 (점수만)",
      "관심 공고 저장 5건",
      "기본 검색 필터",
      "대시보드 열람",
    ],
    limitations: [
      "난이도·위험 요소 분석 미제공",
      "업종별 리포트 미제공",
      "마감 알림 미제공",
    ],
    cta: "무료 체험 시작",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "프로",
    price: "9,900",
    period: "월",
    description: "입찰 정보를 빠르게 확인하고 싶은 분께 적합합니다.",
    features: [
      "일 50건 공고 조회",
      "AI 분석 (점수 + 난이도)",
      "관심 공고 저장 30건",
      "마감 알림 (이메일)",
      "이메일 고객지원",
    ],
    limitations: [
      "위험 요소·추천 이유 미제공",
      "업종별 리포트 미제공",
      "자격 요건 분석 미제공",
    ],
    cta: "프로 시작하기",
    href: "/checkout?plan=pro",
    highlighted: false,
  },
  {
    name: "맥스",
    price: "19,800",
    period: "월",
    description: "입찰에 적극적으로 참여하는 기업에 적합합니다.",
    features: [
      "무제한 공고 조회",
      "AI 분석 전체 (위험 요소, 추천 이유)",
      "관심 공고 무제한 저장",
      "필요 자격 요건 분석",
      "업종별 분석 리포트",
      "공고 변경 추적",
      "세금계산서 발행",
      "우선 고객지원",
    ],
    limitations: [],
    cta: "맥스 시작하기",
    href: "/checkout?plan=max",
    highlighted: true,
  },
  {
    name: "엔터프라이즈",
    price: "59,000",
    period: "월",
    description: "대규모 조직과 맞춤 요구사항이 있는 기업을 위한 플랜입니다.",
    features: [
      "맥스 기능 전체 포함",
      "맞춤 AI 분석 모델",
      "팀 멤버 관리 (5인 이상)",
      "API 연동",
      "전담 고객 매니저",
      "SLA 보장 (99.9%)",
      "온보딩 교육",
      "월간 분석 리포트",
    ],
    limitations: [],
    cta: "엔터프라이즈 시작하기",
    href: "/checkout?plan=enterprise",
    highlighted: false,
  },
];

const faqs = [
  {
    q: "무료 체험 후 자동으로 결제되나요?",
    a: "아니요. 무료 체험 기간이 종료되면 자동으로 무료 플랜으로 전환됩니다. 결제 정보를 등록하지 않으면 과금되지 않습니다.",
  },
  {
    q: "프로 플랜을 중도 해지할 수 있나요?",
    a: "네, 언제든지 해지할 수 있습니다. 해지 후에도 결제 기간이 끝날 때까지 프로 기능을 이용할 수 있습니다.",
  },
  {
    q: "결제 수단은 무엇을 지원하나요?",
    a: "신용/체크카드, 계좌이체, 카카오페이, 네이버페이를 지원합니다.",
  },
  {
    q: "세금계산서 발행이 가능한가요?",
    a: "네, 사업자 회원은 세금계산서 발행이 가능합니다. 결제 후 고객지원으로 요청해 주세요.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-bold text-blue-400">
            BID HUNTER
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/login" className="text-sm text-slate-300 hover:text-white">
              로그인
            </Link>
            <Link href="/signup" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500">
              무료 시작
            </Link>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h1 className="text-center text-4xl font-bold">요금제</h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
          비즈니스 규모에 맞는 요금제를 선택하세요. 14일 무료 체험으로 시작할 수 있습니다.
        </p>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-xl border p-6 ${
                plan.highlighted
                  ? "border-blue-500 bg-slate-900 ring-1 ring-blue-500/50"
                  : "border-slate-800 bg-slate-900"
              }`}
            >
              {plan.highlighted && (
                <p className="mb-3 text-xs font-semibold tracking-wider text-blue-400">
                  가장 인기
                </p>
              )}
              <h2 className="text-xl font-bold">{plan.name}</h2>
              <p className="mt-1 text-sm text-slate-400">{plan.description}</p>
              <p className="mt-4">
                {plan.price === "문의" ? (
                  <span className="text-3xl font-bold">문의</span>
                ) : (
                  <>
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-slate-400">원/{plan.period}</span>
                  </>
                )}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-slate-300">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
                {plan.limitations.map((l) => (
                  <li key={l} className="flex items-start gap-2 text-slate-500">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    {l}
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`mt-6 block rounded-lg px-4 py-2.5 text-center text-sm font-medium ${
                  plan.highlighted
                    ? "bg-blue-600 text-white hover:bg-blue-500"
                    : "border border-slate-700 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-800 bg-slate-900/30 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-bold">자주 묻는 질문</h2>
          <div className="mt-10 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h3 className="font-semibold">{faq.q}</h3>
                <p className="mt-2 text-sm text-slate-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600">&copy; 2026 BID HUNTER. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <Link href="/terms" className="hover:text-white">이용약관</Link>
            <Link href="/privacy" className="hover:text-white">개인정보처리방침</Link>
            <Link href="/" className="hover:text-white">홈</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
