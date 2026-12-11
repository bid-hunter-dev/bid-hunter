import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BID HUNTER | AI 입찰 분석 플랫폼 - 나라장터 입찰공고 AI 분석",
  description:
    "수천 건의 나라장터 입찰공고를 AI가 자동 분석하여 유망 사업기회를 추천합니다. 14일 무료 체험으로 시작하세요.",
  alternates: { canonical: "/" },
};

const features = [
  {
    title: "AI 입찰공고 분석",
    description: "나라장터 입찰공고를 AI가 자동으로 분석하여 사업기회 점수, 진입 난이도, 위험 요소를 한눈에 파악합니다.",
    icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  },
  {
    title: "유망 사업기회 추천",
    description: "AI가 선별한 높은 점수의 유망 입찰공고를 우선 추천받아 경쟁력 있는 사업기회를 놓치지 마세요.",
    icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
  },
  {
    title: "업종별 분석 리포트",
    description: "사업 분류별 입찰 현황과 경쟁 강도를 분석하여 귀사에 맞는 최적의 입찰 전략을 수립하세요.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    title: "실시간 마감 알림",
    description: "관심 공고의 마감일 변경, 공고 수정 등 중요 변동사항을 실시간으로 알려드립니다.",
    icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
  },
];

const stats = [
  { value: "2,200+", label: "수집된 입찰공고" },
  { value: "AI", label: "자동 분석 엔진" },
  { value: "24/7", label: "실시간 모니터링" },
  { value: "95%", label: "분석 정확도" },
];

const plans = [
  {
    name: "무료 체험",
    price: "0",
    period: "14일",
    features: ["일 10건 공고 조회", "기본 AI 점수", "관심 공고 5건"],
    cta: "무료로 시작하기",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "프로",
    price: "9,900",
    period: "월",
    features: ["일 50건 공고 조회", "점수 + 난이도 분석", "관심 공고 30건", "마감 알림"],
    cta: "프로 시작하기",
    href: "/checkout?plan=pro",
    highlighted: false,
  },
  {
    name: "맥스",
    price: "19,800",
    period: "월",
    features: ["무제한 조회", "AI 전체 분석", "업종별 리포트", "자격 요건 분석", "우선 지원"],
    cta: "맥스 시작하기",
    href: "/checkout?plan=max",
    highlighted: true,
  },
  {
    name: "엔터프라이즈",
    price: "59,000",
    period: "월",
    features: ["맞춤 AI 모델", "팀 관리 (5인+)", "API 연동", "전담 매니저"],
    cta: "시작하기",
    href: "/checkout?plan=enterprise",
    highlighted: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <header className="border-b border-slate-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-bold text-blue-400">
            BID HUNTER
          </Link>
          <div className="flex items-center gap-3 sm:gap-6">
            <Link href="/pricing" className="hidden text-sm text-slate-300 hover:text-white sm:block">
              요금제
            </Link>
            <Link href="/faq" className="hidden text-sm text-slate-300 hover:text-white sm:block">
              FAQ
            </Link>
            <Link href="/contact" className="hidden text-sm text-slate-300 hover:text-white sm:block">
              문의
            </Link>
            <Link
              href="/login"
              className="text-sm text-slate-300 hover:text-white"
            >
              로그인
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
            >
              무료 시작
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-32">
        <p className="text-sm font-medium tracking-wider text-blue-400">
          AI PROCUREMENT INTELLIGENCE
        </p>
        <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          나라장터 입찰공고를
          <br />
          <span className="text-blue-400">AI로 분석</span>하고
          <br />
          사업기회를 발견하세요
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          수천 건의 입찰공고를 AI가 자동으로 분석하여 귀사에 적합한 유망 사업기회를 추천합니다.
          더 이상 공고를 하나하나 읽지 마세요.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/signup"
            className="rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold hover:bg-blue-500"
          >
            14일 무료 체험 시작
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg border border-slate-700 px-8 py-3 text-lg text-slate-300 hover:bg-slate-800"
          >
            데모 보기
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-800 bg-slate-900/50 py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 sm:grid-cols-4 sm:px-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-blue-400">{stat.value}</p>
              <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-bold">주요 기능</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
          BID HUNTER는 나라장터 입찰공고를 AI 기술로 분석하여 최적의 사업기회를 발견합니다.
        </p>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-slate-800 bg-slate-900 p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600/20">
                <svg
                  className="h-6 w-6 text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust badges */}
      <section className="border-t border-slate-800 px-4 py-12 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-8 text-sm text-slate-500 sm:gap-12">
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>SSL 보안 인증</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>개인정보 암호화</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
            <span>AI 분석 엔진</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>24시간 모니터링</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            <span>포트원 안전결제</span>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="border-t border-slate-800 bg-slate-900/30 px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-bold">합리적인 요금제</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
          14일 무료 체험 후 비즈니스에 맞는 요금제를 선택하세요.
        </p>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl border p-6 ${
                plan.highlighted
                  ? "border-blue-500 bg-slate-900 ring-1 ring-blue-500/50"
                  : "border-slate-800 bg-slate-900"
              }`}
            >
              {plan.highlighted && (
                <p className="mb-4 text-xs font-semibold tracking-wider text-blue-400">
                  가장 인기
                </p>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="mt-3">
                {plan.price === "문의" ? (
                  <span className="text-3xl font-bold">문의</span>
                ) : (
                  <>
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-slate-400">원/{plan.period}</span>
                  </>
                )}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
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
        <p className="mt-8 text-center">
          <Link href="/pricing" className="text-sm text-blue-400 hover:text-blue-300">
            요금제 자세히 보기 →
          </Link>
        </p>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
        <h2 className="text-3xl font-bold">지금 바로 시작하세요</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-400">
          14일 무료 체험으로 BID HUNTER의 AI 입찰 분석을 경험해보세요.
          신용카드 없이 시작할 수 있습니다.
        </p>
        <Link
          href="/signup"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold hover:bg-blue-500"
        >
          무료 체험 시작하기
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div>
              <p className="text-lg font-bold text-blue-400">BID HUNTER</p>
              <p className="mt-1 text-sm text-slate-500">AI 입찰 분석 플랫폼</p>
            </div>
            <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm text-slate-400 sm:grid-cols-3">
              <Link href="/pricing" className="hover:text-white">요금제</Link>
              <Link href="/faq" className="hover:text-white">자주 묻는 질문</Link>
              <Link href="/contact" className="hover:text-white">문의하기</Link>
              <Link href="/terms" className="hover:text-white">이용약관</Link>
              <Link href="/privacy" className="hover:text-white">개인정보처리방침</Link>
              <Link href="/refund" className="hover:text-white">환불 정책</Link>
            </div>
          </div>
          <p className="mt-8 text-xs text-slate-600">
            &copy; 2026 BID HUNTER. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
