"use client";

import { useState } from "react";
import { createClient } from "../lib/supabase-browser";

export function ProfileForm({ defaultName }: { defaultName: string }) {
  const [name, setName] = useState(defaultName);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  async function handleSave() {
    setStatus("saving");
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({
      data: { full_name: name },
    });
    setStatus(error ? "error" : "saved");
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h3 className="text-lg font-bold text-white">프로필 수정</h3>
      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="display-name" className="block text-sm text-slate-300">
            이름 / 닉네임
          </label>
          <input
            id="display-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={50}
            className="mt-2 block w-full max-w-md rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-500"
            placeholder="이름을 입력하세요"
          />
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            disabled={status === "saving" || name === defaultName}
            onClick={handleSave}
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50"
          >
            {status === "saving" ? "저장 중..." : "저장"}
          </button>
          {status === "saved" && (
            <p className="text-sm text-green-400">저장되었습니다.</p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400">저장에 실패했습니다.</p>
          )}
        </div>
      </div>
    </div>
  );
}
