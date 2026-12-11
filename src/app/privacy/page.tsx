import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-bold text-blue-400">BID HUNTER</Link>
          <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white">대시보드</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold">개인정보처리방침</h1>
        <p className="mt-2 text-sm text-slate-400">시행일: 2026년 1월 1일</p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="text-lg font-semibold text-white">1. 개인정보의 수집 항목 및 수집 방법</h2>
            <p className="mt-3">서비스는 회원가입 및 서비스 제공을 위해 다음 정보를 수집합니다.</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>필수 항목: 이메일 주소, 비밀번호, 회사명, 담당자명</li>
              <li>선택 항목: 연락처, 사업자등록번호</li>
              <li>자동 수집: 서비스 이용기록, 접속 로그, 쿠키</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">2. 개인정보의 수집 및 이용 목적</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>회원 가입 및 관리: 본인 확인, 서비스 제공, 고객 상담</li>
              <li>서비스 제공: AI 분석 결과 제공, 관심 공고 알림, 맞춤 추천</li>
              <li>요금 결제: 유료 서비스 결제 처리, 세금계산서 발행</li>
              <li>서비스 개선: 이용 통계 분석, 서비스 품질 향상</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">3. 개인정보의 보유 및 이용 기간</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>회원 탈퇴 시 즉시 파기 (단, 관련 법령에 따라 일정 기간 보존이 필요한 경우 해당 기간 동안 보관)</li>
              <li>전자상거래법에 따른 계약 및 결제 기록: 5년</li>
              <li>통신비밀보호법에 따른 접속 기록: 3개월</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">4. 개인정보의 제3자 제공</h2>
            <p className="mt-3">
              서비스는 원칙적으로 회원의 개인정보를 제3자에게 제공하지 않습니다. 다만, 다음의 경우에는 예외로 합니다.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>회원이 사전에 동의한 경우</li>
              <li>법령에 의해 요구되는 경우</li>
              <li>결제 처리를 위해 PG사(결제대행사)에 필요한 최소 정보 제공</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">5. 개인정보의 안전성 확보 조치</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>비밀번호의 암호화 저장</li>
              <li>SSL/TLS를 통한 데이터 전송 암호화</li>
              <li>개인정보 접근 권한 제한</li>
              <li>정기적인 보안 점검</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">6. 이용자의 권리</h2>
            <p className="mt-3">회원은 언제든지 다음 권리를 행사할 수 있습니다.</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>개인정보 열람, 정정, 삭제 요청</li>
              <li>개인정보 처리 정지 요청</li>
              <li>동의 철회 (회원 탈퇴)</li>
            </ul>
            <p className="mt-3">
              위 요청은 서비스 내 설정 또는 고객지원(support@bidhunter.kr)을 통해 가능합니다.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">7. 개인정보 보호책임자</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>담당부서: 개인정보보호팀</li>
              <li>이메일: rorasiu@icloud.com</li>
            </ul>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-800 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600">&copy; 2026 BID HUNTER. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <Link href="/terms" className="hover:text-white">이용약관</Link>
            <Link href="/" className="hover:text-white">홈</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
