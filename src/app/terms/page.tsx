import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-bold text-blue-400">BID HUNTER</Link>
          <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white">대시보드</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold">이용약관</h1>
        <p className="mt-2 text-sm text-slate-400">시행일: 2026년 1월 1일</p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-lg font-semibold text-white">제1조 (목적)</h2>
            <p className="mt-3">
              본 약관은 BID HUNTER(이하 &ldquo;서비스&rdquo;)가 제공하는 AI 입찰 분석 서비스의 이용조건, 절차 및 기타 필요한 사항을 규정함을 목적으로 합니다.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">제2조 (정의)</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>&ldquo;서비스&rdquo;란 BID HUNTER가 제공하는 나라장터 입찰공고 AI 분석, 검색, 알림 등 관련 제반 서비스를 말합니다.</li>
              <li>&ldquo;회원&rdquo;이란 서비스에 가입하여 이용계약을 체결한 자를 말합니다.</li>
              <li>&ldquo;유료 서비스&rdquo;란 서비스 중 별도의 이용요금을 지불해야 이용 가능한 서비스를 말합니다.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">제3조 (서비스의 제공)</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>나라장터 입찰공고 수집 및 검색</li>
              <li>AI 기반 입찰공고 분석 (사업기회 점수, 진입 난이도, 위험 요소 등)</li>
              <li>관심 공고 저장 및 변경 알림</li>
              <li>업종별 분석 리포트</li>
              <li>기타 서비스가 정하는 업무</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">제4조 (이용요금 및 결제)</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>유료 서비스의 이용요금은 서비스 내 요금제 페이지에 게시합니다.</li>
              <li>결제는 신용카드, 계좌이체, 간편결제 등 서비스가 지원하는 수단으로 가능합니다.</li>
              <li>유료 서비스 구독은 이용기간 만료 시 자동 갱신되며, 갱신 7일 전 이메일로 안내합니다.</li>
              <li>환불은 결제일로부터 7일 이내 미사용 시 전액 환불이 가능하며, 이후에는 잔여 기간에 대한 일할 환불이 적용됩니다.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">제5조 (회원의 의무)</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>회원은 본인의 계정 정보를 안전하게 관리해야 합니다.</li>
              <li>서비스의 분석 결과를 무단으로 재배포하거나 상업적으로 재가공할 수 없습니다.</li>
              <li>서비스의 정상적인 운영을 방해하는 행위를 해서는 안 됩니다.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">제6조 (면책)</h2>
            <p className="mt-3">
              서비스에서 제공하는 AI 분석 결과는 참고용이며, 입찰 의사결정에 대한 최종 책임은 회원에게 있습니다.
              서비스는 분석 결과의 정확성이나 완전성을 보장하지 않으며, 이에 따른 손해에 대해 책임을 지지 않습니다.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">제7조 (분쟁 해결)</h2>
            <p className="mt-3">
              서비스 이용과 관련한 분쟁은 대한민국 법률에 따라 해결하며, 관할법원은 서울중앙지방법원으로 합니다.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-800 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600">&copy; 2026 BID HUNTER. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <Link href="/privacy" className="hover:text-white">개인정보처리방침</Link>
            <Link href="/" className="hover:text-white">홈</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
