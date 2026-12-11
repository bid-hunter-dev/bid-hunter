"use client";

import * as PortOne from "@portone/browser-sdk/v2";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useId, useState } from "react";

const plans: Record<string, { name: string; price: number; period: string; description: string }> = {
  pro: {
    name: "프로",
    price: 9900,
    period: "월",
    description: "일 50건 조회, 점수+난이도 분석, 관심 공고 30건, 마감 알림",
  },
  max: {
    name: "맥스",
    price: 19800,
    period: "월",
    description: "무제한 조회, AI 전체 분석, 업종별 리포트, 자격 요건 분석, 우선 지원",
  },
  enterprise: {
    name: "엔터프라이즈",
    price: 59000,
    period: "월",
    description: "맞춤 AI 모델, 팀 관리 (5인+), API 연동, 전담 매니저",
  },
};

type Step = "form" | "processing" | "done" | "error";

function CheckoutForm() {
  const searchParams = useSearchParams();
  const planKey = searchParams.get("plan") ?? "pro";
  const plan = plans[planKey] ?? plans.pro;
  const orderId = useId().replace(/:/g, "_") + "_" + Date.now();

  const [step, setStep] = useState<Step>("form");
  const [errorMsg, setErrorMsg] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("CARD");
  const [agreed, setAgreed] = useState(false);

  // Form state
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [bizNumber, setBizNumber] = useState("");
  const [bizEmail, setBizEmail] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");

  const vat = Math.round(plan.price * 0.1);
  const total = plan.price + vat;

  const storeId = process.env.NEXT_PUBLIC_PORTONE_STORE_ID;
  const channelKey = process.env.NEXT_PUBLIC_PORTONE_CHANNEL_KEY;
  const isConfigured = Boolean(storeId && channelKey);

  async function handlePayment() {
    if (!isConfigured) {
      setErrorMsg("결제 설정이 완료되지 않았습니다. 관리자에게 문의해주세요.");
      setStep("error");
      return;
    }

    setStep("processing");
    setErrorMsg("");

    try {
      const response = await PortOne.requestPayment({
        storeId: storeId!,
        channelKey: channelKey!,
        paymentId: `bid-hunter-${orderId}`,
        orderName: `BID HUNTER ${plan.name}`,
        totalAmount: total,
        currency: "CURRENCY_KRW",
        payMethod: paymentMethod as "CARD" | "TRANSFER" | "EASY_PAY",
        customer: {
          fullName: buyerName || undefined,
          phoneNumber: buyerPhone || undefined,
          email: email || undefined,
        },
        customData: {
          planId: planKey,
          email,
          companyName,
          bizNumber,
          bizEmail,
        } as Record<string, any>,
      });

      if (!response || response.code != null) {
        setErrorMsg(response?.message ?? "결제가 취소되었습니다.");
        setStep("form");
        return;
      }

      // Verify payment on server
      const verifyRes = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentId: response.paymentId,
          planId: planKey,
        }),
      });

      const verifyData = await verifyRes.json();

      if (!verifyRes.ok || !verifyData.success) {
        setErrorMsg(verifyData.error ?? "결제 검증에 실패했습니다.");
        setStep("error");
        return;
      }

      setStep("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "결제 중 오류가 발생했습니다.");
      setStep("error");
    }
  }

  if (step === "done") {
    return (
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-900/50">
          <svg className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-6 text-2xl font-bold">결제가 완료되었습니다</h2>
        <p className="mt-3 text-slate-400">
          {plan.name} 플랜이 활성화되었습니다. 지금 바로 모든 기능을 사용하세요.
        </p>
        {bizNumber && (
          <p className="mt-2 text-sm text-slate-500">
            세금계산서는 {bizEmail || email}로 발행됩니다.
          </p>
        )}
        <Link
          href="/dashboard"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500"
        >
          대시보드로 이동
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      {step === "error" && (
        <div className="mb-6 rounded-xl border border-red-900 bg-red-950/30 p-4 text-sm text-red-400">
          {errorMsg || "결제 처리 중 오류가 발생했습니다."}
          <button
            type="button"
            onClick={() => setStep("form")}
            className="ml-3 text-red-300 underline hover:text-red-200"
          >
            다시 시도
          </button>
        </div>
      )}

      {!isConfigured && (
        <div className="mb-6 rounded-xl border border-yellow-900 bg-yellow-950/30 p-4 text-sm text-yellow-400">
          포트원 결제 설정이 필요합니다. <code>.env.local</code>에 <code>NEXT_PUBLIC_PORTONE_STORE_ID</code>,{" "}
          <code>NEXT_PUBLIC_PORTONE_CHANNEL_KEY</code>, <code>PORTONE_API_SECRET</code>을 설정해주세요.
          <a
            href="https://admin.portone.io"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 underline hover:text-yellow-300"
          >
            포트원 관리자 콘솔 →
          </a>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Payment form */}
        <div className="lg:col-span-3">
          <h2 className="text-xl font-bold">결제 정보</h2>

          {/* Buyer info */}
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="buyer-name" className="block text-sm text-slate-300">이름/담당자명</label>
                <input
                  id="buyer-name"
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="홍길동"
                  className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                />
              </div>
              <div>
                <label htmlFor="buyer-phone" className="block text-sm text-slate-300">연락처</label>
                <input
                  id="buyer-phone"
                  type="tel"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                />
              </div>
            </div>
            <div>
              <label htmlFor="buyer-email" className="block text-sm text-slate-300">이메일</label>
              <input
                id="buyer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@company.com"
                className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
              />
            </div>
          </div>

          {/* Payment method */}
          <div className="mt-8">
            <p className="text-sm font-medium text-slate-300">결제 수단</p>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { id: "CARD", label: "신용/체크카드" },
                { id: "TRANSFER", label: "계좌이체" },
                { id: "EASY_PAY", label: "간편결제" },
              ].map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPaymentMethod(id)}
                  className={`rounded-lg border px-3 py-2.5 text-sm ${
                    paymentMethod === id
                      ? "border-blue-500 bg-blue-600/20 text-blue-400"
                      : "border-slate-700 text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {paymentMethod === "CARD" && "결제 버튼을 누르면 카드 결제창이 열립니다."}
              {paymentMethod === "TRANSFER" && "결제 버튼을 누르면 계좌이체 창이 열립니다."}
              {paymentMethod === "EASY_PAY" && "카카오페이, 네이버페이 등 간편결제를 선택할 수 있습니다."}
            </p>
          </div>

          {/* Business info */}
          <div className="mt-8">
            <h3 className="text-lg font-bold">사업자 정보 <span className="text-sm font-normal text-slate-400">(세금계산서 발행 시)</span></h3>
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="company-name" className="block text-sm text-slate-300">상호명</label>
                  <input
                    id="company-name"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="상호명"
                    className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                  />
                </div>
                <div>
                  <label htmlFor="biz-number" className="block text-sm text-slate-300">사업자등록번호</label>
                  <input
                    id="biz-number"
                    type="text"
                    value={bizNumber}
                    onChange={(e) => setBizNumber(e.target.value)}
                    maxLength={12}
                    placeholder="000-00-00000"
                    className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="biz-email" className="block text-sm text-slate-300">세금계산서 수신 이메일</label>
                <input
                  id="biz-email"
                  type="email"
                  value={bizEmail}
                  onChange={(e) => setBizEmail(e.target.value)}
                  placeholder="tax@company.com"
                  className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="sticky top-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-bold">주문 요약</h3>

            <div className="mt-4 rounded-lg bg-slate-950 p-4">
              <p className="font-semibold text-blue-400">{plan.name}</p>
              <p className="mt-1 text-sm text-slate-400">{plan.description}</p>
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">상품 금액</span>
                <span>{plan.price.toLocaleString("ko-KR")}원</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">부가세 (10%)</span>
                <span>{vat.toLocaleString("ko-KR")}원</span>
              </div>
              <div className="border-t border-slate-800 pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>총 결제 금액</span>
                  <span className="text-blue-400">{total.toLocaleString("ko-KR")}원</span>
                </div>
              </div>
            </div>

            <label className="mt-6 flex items-start gap-2 text-sm text-slate-400">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-900 text-blue-600"
              />
              <span>
                <Link href="/terms" className="text-blue-400 hover:text-blue-300">이용약관</Link>,{" "}
                <Link href="/privacy" className="text-blue-400 hover:text-blue-300">개인정보처리방침</Link>,{" "}
                결제 및 환불 정책에 동의합니다.
              </span>
            </label>

            <button
              type="button"
              disabled={!agreed || step === "processing"}
              onClick={handlePayment}
              className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-500 disabled:opacity-50"
            >
              {step === "processing" ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                    <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                  </svg>
                  결제 처리 중...
                </span>
              ) : (
                `${total.toLocaleString("ko-KR")}원 결제하기`
              )}
            </button>

            <div className="mt-4 flex items-center justify-center gap-1 text-xs text-slate-500">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>SSL 암호화로 안전하게 결제됩니다</span>
            </div>

            <p className="mt-3 text-center text-xs text-slate-600">
              결제 대행: 포트원(PortOne)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-bold text-blue-400">
            BID HUNTER
          </Link>
          <Link href="/pricing" className="text-sm text-slate-300 hover:text-white">
            요금제 보기
          </Link>
        </nav>
      </header>

      <main className="px-4 py-10 sm:px-6">
        <h1 className="mb-8 text-center text-3xl font-bold">구독 결제</h1>
        <Suspense fallback={<p className="text-center text-slate-400">로딩 중...</p>}>
          <CheckoutForm />
        </Suspense>
      </main>

      <footer className="border-t border-slate-800 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600">&copy; 2026 BID HUNTER. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <Link href="/terms" className="hover:text-white">이용약관</Link>
            <Link href="/privacy" className="hover:text-white">개인정보처리방침</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
