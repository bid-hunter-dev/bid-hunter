"use client";

import Link from "next/link";
import { useTransition } from "react";

export default function AppError({ retry }: { retry: () => void }) {
  const [pending, startTransition] = useTransition();

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white lg:p-10">
      <div className="mx-auto max-w-xl rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h1 className="text-2xl font-bold">화면을 불러오지 못했습니다</h1>
        <p className="mt-3 text-slate-300" role="status">
          {pending ? "다시 불러오는 중입니다." : "다시 시도하거나 대시보드로 돌아갈 수 있습니다."}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            disabled={pending}
            onClick={() => startTransition(() => retry())}
            className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-500 disabled:opacity-60"
          >
            다시 시도
          </button>
          <Link href="/" className="text-blue-400 hover:text-blue-300">대시보드로 돌아가기</Link>
        </div>
      </div>
    </main>
  );
}
