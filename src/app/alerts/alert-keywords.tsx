"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "../lib/supabase-browser";

type Keyword = {
  id: string;
  keyword: string;
  created_at: string;
  match_count?: number;
};

export function AlertKeywords({ userId }: { userId: string }) {
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [newKeyword, setNewKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const supabase = createClient();

  useEffect(() => {
    loadKeywords();
  }, []);

  async function loadKeywords() {
    setLoading(true);
    const { data } = await supabase
      .from("user_keywords")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (data) {
      const withCounts = await Promise.all(
        data.map(async (kw) => {
          const { count } = await supabase
            .from("bid_search")
            .select("*", { count: "exact", head: true })
            .ilike("title", `%${kw.keyword}%`);
          return { ...kw, match_count: count ?? 0 };
        }),
      );
      setKeywords(withCounts);
    }
    setLoading(false);
  }

  async function addKeyword() {
    const trimmed = newKeyword.trim();
    if (!trimmed) return;
    if (keywords.some((k) => k.keyword === trimmed)) {
      setError("이미 등록된 키워드입니다.");
      return;
    }
    if (keywords.length >= 20) {
      setError("키워드는 최대 20개까지 등록할 수 있습니다.");
      return;
    }

    setSaving(true);
    setError("");
    const { data, error: insertError } = await supabase
      .from("user_keywords")
      .insert({ user_id: userId, keyword: trimmed })
      .select()
      .single();

    if (insertError) {
      setError(insertError.code === "23505" ? "이미 등록된 키워드입니다." : "키워드 등록에 실패했습니다. 테이블이 아직 생성되지 않았을 수 있습니다.");
      setSaving(false);
      return;
    }

    setNewKeyword("");
    setSaving(false);
    await loadKeywords();
  }

  async function removeKeyword(id: string) {
    await supabase.from("user_keywords").delete().eq("id", id);
    setKeywords((prev) => prev.filter((k) => k.id !== id));
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
        <p className="text-slate-400">키워드를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-lg font-bold text-white">키워드 등록</h2>
        <p className="mt-2 text-sm text-slate-400">
          관심 있는 키워드를 등록하세요. 등록한 키워드가 포함된 입찰공고를 쉽게 찾을 수 있습니다.
        </p>
        {error && (
          <p className="mt-3 text-sm text-red-400">{error}</p>
        )}
        <div className="mt-4 flex gap-3">
          <input
            type="text"
            value={newKeyword}
            onChange={(e) => setNewKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addKeyword()}
            maxLength={50}
            placeholder="예: 소프트웨어, 클라우드, SI"
            className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white placeholder-slate-500"
          />
          <button
            type="button"
            onClick={addKeyword}
            disabled={saving || !newKeyword.trim()}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50"
          >
            {saving ? "등록 중..." : "등록"}
          </button>
        </div>
      </div>

      {keywords.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/50 p-8 text-center">
          <p className="text-slate-400">등록된 키워드가 없습니다.</p>
          <p className="mt-2 text-sm text-slate-500">
            위에서 관심 키워드를 등록하면 관련 입찰공고를 빠르게 찾을 수 있습니다.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {keywords.map((kw) => (
            <div
              key={kw.id}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-4"
            >
              <div className="flex items-center gap-4">
                <span className="text-lg font-semibold text-blue-400">{kw.keyword}</span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
                  {kw.match_count !== undefined ? `${kw.match_count}건 매칭` : "확인 중"}
                </span>
                <Link
                  href={`/bids?q=${encodeURIComponent(kw.keyword)}`}
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  공고 보기 →
                </Link>
              </div>
              <button
                type="button"
                onClick={() => removeKeyword(kw.id)}
                className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                삭제
              </button>
            </div>
          ))}
          <p className="text-sm text-slate-500">
            {keywords.length}/20개 키워드 등록됨
          </p>
        </div>
      )}
    </div>
  );
}
