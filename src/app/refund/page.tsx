import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "환불 정책",
  description: "BID HUNTER 서비스의 환불 및 청약철회 정책을 안내합니다.",
};

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-bold text-blue-400">BID HUNTER</Link>
          <Link href="/pricing" className="text-sm text-slate-300 hover:text-white">요금제</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold">환불 정책</h1>
        <p className="mt-2 text-sm text-slate-500">시행일: 2026년 1월 1일</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-lg font-semibold text-white">1. 무료 체험 기간</h2>
            <p className="mt-3">
              14일 무료 체험 기간 중에는 별도의 결제가 발생하지 않습니다.
              체험 기간 종료 전 언제든지 구독을 취소할 수 있으며, 이 경우 요금이 청구되지 않습니다.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">2. 청약철회(환불) 기준</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>결제일로부터 7일 이내에 서비스를 이용하지 않은 경우, 전액 환불이 가능합니다.</li>
              <li>결제일로부터 7일 이내라도 서비스를 이용한 경우, 이용 일수에 해당하는 금액을 차감 후 환불합니다.</li>
              <li>결제일로부터 7일이 경과한 경우, 잔여 기간에 대한 일할 계산 환불이 가능합니다.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">3. 환불 절차</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>고객지원 이메일(<a href="mailto:rorasiu@icloud.com" className="text-blue-400 hover:text-blue-300">rorasiu@icloud.com</a>)로 환불 요청</li>
              <li>담당자가 환불 사유 및 이용 내역 확인 (영업일 기준 1일 이내)</li>
              <li>환불 금액 산정 및 고객 안내</li>
              <li>환불 승인 후 영업일 기준 3~5일 이내 결제 수단으로 환불 처리</li>
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">4. 환불이 제한되는 경우</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>이용약관을 위반하여 서비스 이용이 제한된 경우</li>
              <li>허위 또는 부정한 방법으로 결제한 경우</li>
              <li>제3자에게 계정을 양도하거나 공유한 경우</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">5. 연간 구독 환불</h2>
            <p className="mt-3">
              연간 구독의 경우, 결제일로부터 14일 이내에 환불을 요청하면 전액 환불이 가능합니다.
              14일 경과 후에는 이용 월수를 월간 정가 기준으로 차감한 나머지를 환불합니다.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">6. 구독 해지</h2>
            <p className="mt-3">
              구독 해지는 설정 페이지에서 언제든지 가능합니다.
              해지 시 현재 결제 주기가 끝날 때까지 서비스를 계속 이용할 수 있으며,
              다음 결제 주기부터 요금이 청구되지 않습니다.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">7. 문의</h2>
            <p className="mt-3">
              환불 관련 문의는 아래로 연락해주세요.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>이메일: <a href="mailto:rorasiu@icloud.com" className="text-blue-400 hover:text-blue-300">rorasiu@icloud.com</a></li>
              <li>운영시간: 평일 09:00 - 18:00</li>
            </ul>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-800 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600">&copy; 2026 BID HUNTER. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <Link href="/terms" className="hover:text-white">이용약관</Link>
            <Link href="/privacy" className="hover:text-white">개인정보처리방침</Link>
            <Link href="/pricing" className="hover:text-white">요금제</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
