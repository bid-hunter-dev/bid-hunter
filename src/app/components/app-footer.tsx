import Link from "next/link";

export function AppFooter() {
  return (
    <footer className="mt-10 border-t border-slate-800 pt-8 pb-6">
      <div className="flex flex-wrap items-start justify-between gap-8">
        <div>
          <p className="text-sm font-bold text-blue-400">BID HUNTER</p>
          <p className="mt-1 text-xs text-slate-500">AI 입찰 분석 플랫폼</p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs text-slate-400">
          <Link href="/terms" className="hover:text-white">이용약관</Link>
          <Link href="/privacy" className="hover:text-white">개인정보처리방침</Link>
          <Link href="/pricing" className="hover:text-white">요금제</Link>
          <a href="mailto:support@bidhunter.kr" className="hover:text-white">고객지원</a>
        </div>
      </div>
      <p className="mt-6 text-xs text-slate-600">
        &copy; 2026 BID HUNTER. All rights reserved.
      </p>
    </footer>
  );
}
