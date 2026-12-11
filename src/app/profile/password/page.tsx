"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "../../lib/supabase-browser";
import { AppSidebar } from "../../components/app-sidebar";
import { AppFooter } from "../../components/app-footer";

export default function PasswordChangePage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 6) {
      setErrorMsg("비밀번호는 6자 이상이어야 합니다.");
      setStatus("error");
      return;
    }
    if (password !== confirm) {
      setErrorMsg("비밀번호가 일치하지 않습니다.");
      setStatus("error");
      return;
    }

    setStatus("saving");
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setErrorMsg(error.message);
      setStatus("error");
    } else {
      setStatus("done");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AppSidebar />
      <div className="md:ml-64">
        <div className="p-4 sm:p-6 lg:p-10">
          <Link href="/profile" className="text-sm text-blue-400 hover:text-blue-300">
            ← 프로필 돌아가기
          </Link>
          <header className="mb-8 mt-6">
            <h1 className="text-3xl font-bold">비밀번호 변경</h1>
            <p className="mt-3 text-slate-400">새로운 비밀번호를 입력하세요.</p>
          </header>

          <div className="mx-auto max-w-md">
            {status === "done" ? (
              <div className="rounded-xl border border-green-800 bg-green-950/30 p-6 text-center">
                <svg
                  className="mx-auto h-12 w-12 text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <p className="mt-4 text-lg font-bold">비밀번호가 변경되었습니다.</p>
                <Link
                  href="/profile"
                  className="mt-4 inline-block text-sm text-blue-400 hover:text-blue-300"
                >
                  프로필로 돌아가기
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-slate-800 bg-slate-900 p-6">
                {status === "error" && (
                  <p className="text-sm text-red-400">{errorMsg}</p>
                )}
                <div>
                  <label htmlFor="new-password" className="block text-sm text-slate-300">
                    새 비밀번호
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                    className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white"
                    placeholder="6자 이상"
                  />
                </div>
                <div>
                  <label htmlFor="confirm-password" className="block text-sm text-slate-300">
                    비밀번호 확인
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    minLength={6}
                    required
                    className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white"
                    placeholder="비밀번호 재입력"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "saving"}
                  className="w-full rounded-lg bg-blue-600 px-5 py-2.5 font-medium hover:bg-blue-500 disabled:opacity-50"
                >
                  {status === "saving" ? "변경 중..." : "비밀번호 변경"}
                </button>
              </form>
            )}
          </div>
          <AppFooter />
        </div>
      </div>
    </main>
  );
}
