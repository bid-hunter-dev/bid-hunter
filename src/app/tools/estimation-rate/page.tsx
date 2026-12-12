import type { Metadata } from "next";
import { EstimationRateCalculator } from "./calculator";
import { AppFooter } from "../../components/app-footer";

export const metadata: Metadata = {
  title: "사정율 계산기 | BID HUNTER",
  description:
    "공공입찰 사정율을 자동으로 계산하세요. 추정가격과 투찰률을 입력하면 투찰금액, 예정가격 범위, 사정율을 한눈에 확인할 수 있습니다.",
  keywords: ["사정율 계산기", "투찰률 계산", "공공입찰", "나라장터", "예정가격", "입찰가 계산"],
};

export default function EstimationRatePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8 text-center">
          <a href="/" className="text-sm text-blue-400 hover:text-blue-300">
            ← BID HUNTER 홈으로
          </a>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">사정율 자동 계산기</h1>
          <p className="mt-3 text-slate-400">
            추정가격과 투찰률을 입력하면 투찰금액, 예정가격 범위, 사정율을 자동으로 계산합니다.
          </p>
        </header>

        <EstimationRateCalculator />

        <section className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-bold mb-4">사정율이란?</h2>
          <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <p>
              <strong className="text-white">사정율</strong>은 공공입찰에서 예정가격 대비 입찰가격의 비율을 뜻합니다.
              낙찰하한율과 함께 입찰 전략의 핵심 지표입니다.
            </p>
            <p>
              일반적으로 추정가격의 <strong className="text-green-400">80%~100%</strong> 범위 내에서
              예정가격이 결정되며, 이 범위를 벗어난 투찰가는 무효 처리될 수 있습니다.
            </p>
            <p>
              <strong className="text-white">적격심사 낙찰제</strong>에서는 예정가격의 87.745% 이상을
              투찰해야 하며, 예정가격에 가장 가까운 금액을 제시한 업체가 우선 협상 대상이 됩니다.
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-bold mb-4">BID HUNTER로 더 스마트하게</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            사정율 계산만으로는 부족합니다. BID HUNTER는 AI가 수천 건의 입찰공고를 자동 분석하여
            사업기회 점수, 경쟁 강도, 최적 투찰가를 추천합니다.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="/signup"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500"
            >
              14일 무료 체험 →
            </a>
            <a
              href="/pricing"
              className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm text-slate-300 hover:bg-slate-800"
            >
              요금제 보기
            </a>
          </div>
        </section>
      </div>
      <AppFooter />
    </main>
  );
}
