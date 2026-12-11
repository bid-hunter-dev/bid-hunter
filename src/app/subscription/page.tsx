"use client";

import Link from "next/link";
import { useState } from "react";
import { AppSidebar } from "../components/app-sidebar";
import { AppFooter } from "../components/app-footer";

const allPlans = [
  { id: "free", name: "무료 체험", price: 0, period: "14일", features: ["일 10건 조회", "기본 AI 점수", "관심 공고 5건"] },
  { id: "pro", name: "프로", price: 9900, period: "월", features: ["일 50건 조회", "점수+난이도 분석", "관심 공고 30건", "마감 알림"] },
  { id: "max", name: "맥스", price: 19800, period: "월", features: ["무제한 조회", "AI 전체 분석", "업종별 리포트", "자격 요건 분석"] },
  { id: "enterprise", name: "엔터프라이즈", price: 59000, period: "월", features: ["맞춤 AI 모델", "팀 관리", "API 연동", "전담 매니저"] },
];

const mockPayments = [
  { date: "2026-12-01", plan: "맥스", amount: 21780, method: "신용카드", status: "완료" },
  { date: "2026-11-01", plan: "맥스", amount: 21780, method: "신용카드", status: "완료" },
  { date: "2026-10-01", plan: "프로", amount: 10890, method: "카카오페이", status: "완료" },
];

export default function SubscriptionPage() {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showChangeModal, setShowChangeModal] = useState(false);

  // TODO: 실제로는 서버에서 사용자 구독 정보를 가져옴
  const currentPlan = "max";
  const currentPlanInfo = allPlans.find((p) => p.id === currentPlan)!;
  const nextBillingDate = "2027-01-01";
  const subscribedSince = "2026-10-01";

  return (
    <>
      <AppSidebar />
      <div className="md:ml-64">
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <h1 className="text-2xl font-bold text-white">구독 관리</h1>
          <p className="mt-1 text-sm text-slate-400">현재 구독 플랜과 결제 내역을 관리합니다.</p>

          {/* Current Plan */}
          <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-400">현재 플랜</p>
                <h2 className="mt-1 text-2xl font-bold text-white">
                  {currentPlanInfo.name}
                  <span className="ml-2 rounded-full bg-blue-600/20 px-3 py-1 text-sm font-medium text-blue-400">
                    활성
                  </span>
                </h2>
                <p className="mt-2 text-slate-400">
                  <span className="text-xl font-semibold text-white">
                    {currentPlanInfo.price.toLocaleString("ko-KR")}
                  </span>
                  원/{currentPlanInfo.period} (VAT 별도)
                </p>
              </div>
              <div className="text-right text-sm text-slate-400">
                <p>가입일: {subscribedSince}</p>
                <p className="mt-1">다음 결제일: <span className="text-white">{nextBillingDate}</span></p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={() => setShowChangeModal(true)}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-500"
              >
                플랜 변경
              </button>
              <button
                type="button"
                onClick={() => setShowCancelModal(true)}
                className="rounded-lg border border-slate-700 px-5 py-2 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                구독 해지
              </button>
            </div>
          </div>

          {/* Usage Summary */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">이번 달 공고 조회</p>
              <p className="mt-2 text-2xl font-bold text-white">무제한</p>
              <p className="mt-1 text-xs text-green-400">맥스 플랜 혜택</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">저장된 관심 공고</p>
              <p className="mt-2 text-2xl font-bold text-white">24건</p>
              <p className="mt-1 text-xs text-slate-500">무제한 저장 가능</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">AI 분석 이용</p>
              <p className="mt-2 text-2xl font-bold text-white">전체 기능</p>
              <p className="mt-1 text-xs text-green-400">위험 요소, 추천 이유 포함</p>
            </div>
          </div>

          {/* Payment History */}
          <div className="mt-8">
            <h2 className="text-lg font-bold text-white">결제 내역</h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-800">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900 text-left text-slate-400">
                    <th className="px-5 py-3 font-medium">결제일</th>
                    <th className="px-5 py-3 font-medium">플랜</th>
                    <th className="px-5 py-3 font-medium">금액</th>
                    <th className="px-5 py-3 font-medium">결제 수단</th>
                    <th className="px-5 py-3 font-medium">상태</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {mockPayments.map((payment) => (
                    <tr key={payment.date} className="bg-slate-950 text-slate-300">
                      <td className="px-5 py-3">{payment.date}</td>
                      <td className="px-5 py-3">{payment.plan}</td>
                      <td className="px-5 py-3">{payment.amount.toLocaleString("ko-KR")}원</td>
                      <td className="px-5 py-3">{payment.method}</td>
                      <td className="px-5 py-3">
                        <span className="rounded-full bg-green-900/30 px-2 py-0.5 text-xs text-green-400">
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              세금계산서 발행이 필요하시면{" "}
              <Link href="/contact" className="text-blue-400 hover:text-blue-300">문의하기</Link>를 이용해주세요.
            </p>
          </div>

          {/* Plan Comparison */}
          <div className="mt-8">
            <h2 className="text-lg font-bold text-white">플랜 비교</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {allPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-xl border p-5 ${
                    plan.id === currentPlan
                      ? "border-blue-500 bg-slate-900 ring-1 ring-blue-500/50"
                      : "border-slate-800 bg-slate-900"
                  }`}
                >
                  {plan.id === currentPlan && (
                    <p className="mb-2 text-xs font-semibold text-blue-400">현재 플랜</p>
                  )}
                  <h3 className="font-bold text-white">{plan.name}</h3>
                  <p className="mt-1">
                    <span className="text-xl font-bold text-white">
                      {plan.price === 0 ? "무료" : `${plan.price.toLocaleString("ko-KR")}원`}
                    </span>
                    {plan.price > 0 && <span className="text-sm text-slate-400">/{plan.period}</span>}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <svg className="h-3 w-3 shrink-0 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  {plan.id !== currentPlan && plan.id !== "free" && (
                    <Link
                      href={`/checkout?plan=${plan.id}`}
                      className="mt-3 block rounded-lg border border-slate-700 px-3 py-1.5 text-center text-xs text-slate-300 hover:bg-slate-800"
                    >
                      {plan.price > currentPlanInfo.price ? "업그레이드" : "다운그레이드"}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>
        <AppFooter />

        {/* Cancel Modal */}
        {showCancelModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-lg font-bold text-white">구독을 해지하시겠습니까?</h3>
              <p className="mt-3 text-sm text-slate-400">
                해지하시면 <span className="text-white">{nextBillingDate}</span>까지 현재 플랜을 이용할 수 있으며,
                이후 무료 플랜으로 전환됩니다.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  무제한 조회 → 일 10건으로 제한
                </li>
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  AI 전체 분석 → 기본 점수만
                </li>
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  업종별 리포트, 마감 알림 비활성화
                </li>
              </ul>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowCancelModal(false)}
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-500"
                >
                  구독 유지하기
                </button>
                <button
                  type="button"
                  onClick={() => {
                    // TODO: 실제 해지 API 호출
                    setShowCancelModal(false);
                  }}
                  className="flex-1 rounded-lg border border-red-800 px-4 py-2.5 text-sm text-red-400 hover:bg-red-900/20"
                >
                  해지하기
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Change Plan Modal */}
        {showChangeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-lg rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-lg font-bold text-white">플랜 변경</h3>
              <p className="mt-2 text-sm text-slate-400">
                변경할 플랜을 선택하세요. 업그레이드는 즉시 적용되며, 다운그레이드는 현재 결제 주기 종료 후 적용됩니다.
              </p>
              <div className="mt-5 space-y-3">
                {allPlans.filter((p) => p.id !== "free" && p.id !== currentPlan).map((plan) => (
                  <Link
                    key={plan.id}
                    href={`/checkout?plan=${plan.id}`}
                    className="flex items-center justify-between rounded-xl border border-slate-700 p-4 hover:border-blue-500 hover:bg-slate-800"
                  >
                    <div>
                      <p className="font-medium text-white">{plan.name}</p>
                      <p className="mt-0.5 text-sm text-slate-400">
                        {plan.features.slice(0, 2).join(", ")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">{plan.price.toLocaleString("ko-KR")}원</p>
                      <p className="text-xs text-slate-400">/{plan.period}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowChangeModal(false)}
                className="mt-5 w-full rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-400 hover:bg-slate-800"
              >
                취소
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
