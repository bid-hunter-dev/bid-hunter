"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

const navItems = [
  { label: "대시보드", href: "/dashboard", match: "/dashboard" },
  { label: "전체 입찰공고", href: "/bids", match: "/bids" },
  { label: "AI 유망 사업", href: "/bids?view=promising", match: "/bids?view=promising" },
  { label: "업종별 분석", href: "/industries", match: "/industries" },
  { label: "통계", href: "/stats", match: "/stats" },
  { label: "입찰 캘린더", href: "/calendar", match: "/calendar" },
  { label: "사정율 계산기", href: "/tools/estimation-rate", match: "/tools" },
  { label: "관심 공고", href: "/saved", match: "/saved" },
  { label: "관심 키워드", href: "/alerts", match: "/alerts" },
  { label: "구독 관리", href: "/subscription", match: "/subscription" },
  { label: "내 프로필", href: "/profile", match: "/profile" },
  { label: "환경 설정", href: "/settings", match: "/settings" },
  { label: "공지사항", href: "/notices", match: "/notices" },
  { label: "도움말", href: "/faq", match: "/faq" },
];

function NavLinks({ onClick }: { onClick?: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <>
      {navItems.map(({ label, href, match }) => {
        const basePath = match.split("?")[0];
        const hasQuery = match.includes("?");
        const isViewPromising = searchParams.get("view") === "promising";

        let active = false;
        if (match === "/dashboard") {
          active = pathname === "/dashboard";
        } else if (match === "/bids?view=promising") {
          active = pathname === "/bids" && isViewPromising;
        } else if (match === "/bids") {
          active = pathname === "/bids" && !isViewPromising;
        } else {
          active = pathname.startsWith(basePath);
        }

        return (
          <Link
            key={href}
            href={href}
            onClick={onClick}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "block rounded-lg bg-blue-600 p-3 font-medium text-white"
                : "block rounded-lg p-3 text-slate-400 hover:bg-slate-800 hover:text-white"
            }
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}

export function AppSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <Suspense>
      {/* Mobile header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 p-4 md:hidden">
        <Link href="/dashboard" className="text-xl font-bold text-blue-400">
          BID HUNTER
        </Link>
        <button
          type="button"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-800"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="16" y1="4" x2="4" y2="16" />
              </>
            ) : (
              <>
                <line x1="3" y1="5" x2="17" y2="5" />
                <line x1="3" y1="10" x2="17" y2="10" />
                <line x1="3" y1="15" x2="17" y2="15" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile nav dropdown */}
      {open && (
        <nav className="border-b border-slate-800 bg-slate-900 p-4 md:hidden">
          <div className="space-y-2">
            <NavLinks onClick={() => setOpen(false)} />
            <Link
              href="/pricing"
              onClick={() => setOpen(false)}
              className="mt-4 block rounded-lg border border-blue-500 bg-blue-600/20 p-3 text-center text-sm font-medium text-blue-400 hover:bg-blue-600/30"
            >
              프리미엄 업그레이드
            </Link>
            <form action="/api/auth/logout" method="POST" className="mt-2">
              <button
                type="submit"
                className="block w-full rounded-lg p-3 text-sm text-slate-500 hover:bg-slate-800 hover:text-slate-300"
              >
                로그아웃
              </button>
            </form>
          </div>
        </nav>
      )}

      {/* Desktop sidebar - fixed */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 overflow-y-auto border-r border-slate-800 bg-slate-900 p-6 md:block">
        <Link href="/dashboard">
          <h1 className="text-2xl font-bold text-blue-400">BID HUNTER</h1>
        </Link>
        <p className="mt-2 text-xs text-slate-400">AI BUSINESS INTELLIGENCE</p>

        <nav className="mt-12 space-y-3">
          <NavLinks />
        </nav>

        <div className="mt-8 space-y-3">
          <Link
            href="/pricing"
            className="block rounded-lg border border-blue-500 bg-blue-600/20 p-3 text-center text-sm font-medium text-blue-400 hover:bg-blue-600/30"
          >
            프리미엄 업그레이드
          </Link>
          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="block w-full rounded-lg p-3 text-sm text-slate-500 hover:bg-slate-800 hover:text-slate-300"
            >
              로그아웃
            </button>
          </form>
        </div>
      </aside>
    </Suspense>
  );
}
