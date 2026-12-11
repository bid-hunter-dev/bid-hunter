"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "../../lib/supabase-browser";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    });

    if (resetError) {
      setError(resetError.message);
      setLoading(false);
      return;
    }

    setSent(true);
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <header className="border-b border-slate-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-bold text-blue-400">BID HUNTER</Link>
          <Link href="/login" className="text-sm text-slate-300 hover:text-white">로그인</Link>
        </nav>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          {sent ? (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-900/50">
                <svg className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="mt-6 text-2xl font-bold">이메일을 확인해주세요</h1>
              <p className="mt-3 text-slate-400">
                <span className="text-white">{email}</span>로 비밀번호 재설정 링크를 보냈습니다.
              </p>
              <Link href="/login" className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500">
                로그인으로 돌아가기
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-center text-3xl font-bold">비밀번호 찾기</h1>
              <p className="mt-3 text-center text-slate-400">
                가입 시 사용한 이메일을 입력하시면 비밀번호 재설정 링크를 보내드립니다.
              </p>

              {error && (
                <div className="mt-6 rounded-lg border border-red-900 bg-red-950/30 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300">이메일</label>
                  <input
                    id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="email@company.com"
                  />
                </div>
                <button type="submit" disabled={loading}
                  className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium hover:bg-blue-500 disabled:opacity-50">
                  {loading ? "전송 중..." : "재설정 링크 보내기"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-400">
                <Link href="/login" className="text-blue-400 hover:text-blue-300">로그인으로 돌아가기</Link>
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
