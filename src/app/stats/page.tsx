import { connection } from "next/server";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import { AppSidebar } from "../components/app-sidebar";
import { AppFooter } from "../components/app-footer";

export const metadata = { title: "통계" };
export const instant = false;

export default async function StatsPage() {
  await connection();

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .replace("T", " ")
    .slice(0, 19);

  const [totalResult, analyzedResult, categoryResult, recentResult, scoreDistResult] =
    await Promise.all([
      supabase
        .from("bid_search")
        .select("*", { count: "exact", head: true }),
      supabase
        .from("bid_search")
        .select("*", { count: "exact", head: true })
        .eq("is_analyzed", true),
      supabase
        .from("bid_search")
        .select("business_category")
        .eq("is_analyzed", true)
        .not("business_category", "is", null),
      supabase
        .from("bid_search")
        .select("*", { count: "exact", head: true })
        .gte("published_at", thirtyDaysAgo),
      supabase
        .from("bid_search")
        .select("opportunity_score")
        .eq("is_analyzed", true)
        .not("opportunity_score", "is", null),
    ]);

  const totalCount = totalResult.count ?? 0;
  const analyzedCount = analyzedResult.count ?? 0;
  const recentCount = recentResult.count ?? 0;
  const analysisRate =
    totalCount > 0 ? ((analyzedCount / totalCount) * 100).toFixed(1) : "0";

  const categoryCounts: Record<string, number> = {};
  for (const row of categoryResult.data ?? []) {
    const cat = row.business_category as string;
    categoryCounts[cat] = (categoryCounts[cat] ?? 0) + 1;
  }
  const topCategories = Object.entries(categoryCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10);

  const scoreBuckets = [0, 0, 0, 0, 0];
  for (const row of scoreDistResult.data ?? []) {
    const s = row.opportunity_score as number;
    if (s >= 80) scoreBuckets[4]++;
    else if (s >= 60) scoreBuckets[3]++;
    else if (s >= 40) scoreBuckets[2]++;
    else if (s >= 20) scoreBuckets[1]++;
    else scoreBuckets[0]++;
  }
  const scoreLabels = ["0-19", "20-39", "40-59", "60-79", "80-100"];
  const maxBucket = Math.max(...scoreBuckets, 1);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AppSidebar />
      <div className="md:ml-64">
        <div className="p-4 sm:p-6 lg:p-10">
          <Link
            href="/dashboard"
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            ← 대시보드 돌아가기
          </Link>
          <header className="mb-8 mt-6">
            <h1 className="text-3xl font-bold">통계</h1>
            <p className="mt-3 text-slate-400">
              입찰공고 수집 및 AI 분석 현황을 한눈에 확인하세요.
            </p>
          </header>

          <div className="mx-auto max-w-5xl space-y-8">
            {/* Overview cards */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { label: "전체 공고", value: totalCount.toLocaleString("ko-KR") },
                { label: "AI 분석 완료", value: analyzedCount.toLocaleString("ko-KR") },
                { label: "분석률", value: `${analysisRate}%` },
                { label: "최근 30일 신규", value: recentCount.toLocaleString("ko-KR") },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-5"
                >
                  <p className="text-sm text-slate-400">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold text-blue-400">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Score distribution */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-xl font-bold">AI 점수 분포</h2>
              <p className="mt-2 text-sm text-slate-400">
                분석 완료된 공고의 사업기회 점수 분포입니다.
              </p>
              <div className="mt-6 space-y-3">
                {scoreLabels.map((label, i) => (
                  <div key={label} className="flex items-center gap-4">
                    <span className="w-16 text-right text-sm text-slate-400">
                      {label}점
                    </span>
                    <div className="flex-1">
                      <div className="h-8 overflow-hidden rounded-lg bg-slate-800">
                        <div
                          className={`h-full rounded-lg ${
                            i >= 3 ? "bg-green-600" : i >= 2 ? "bg-blue-600" : "bg-slate-600"
                          }`}
                          style={{
                            width: `${(scoreBuckets[i] / maxBucket) * 100}%`,
                            minWidth: scoreBuckets[i] > 0 ? "2rem" : "0",
                          }}
                        />
                      </div>
                    </div>
                    <span className="w-16 text-sm text-slate-300">
                      {scoreBuckets[i].toLocaleString("ko-KR")}건
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top categories */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-xl font-bold">사업 분류 TOP 10</h2>
              <p className="mt-2 text-sm text-slate-400">
                가장 많은 공고가 등록된 사업 분류입니다.
              </p>
              {topCategories.length === 0 ? (
                <p className="mt-6 text-slate-500">
                  분류된 공고가 아직 없습니다.
                </p>
              ) : (
                <div className="mt-6 space-y-3">
                  {topCategories.map(([cat, count], i) => {
                    const maxCount = topCategories[0][1];
                    return (
                      <div key={cat} className="flex items-center gap-4">
                        <span className="w-6 text-right text-sm font-medium text-slate-500">
                          {i + 1}
                        </span>
                        <Link
                          href={`/bids?category=${encodeURIComponent(cat)}`}
                          className="w-48 truncate text-sm text-blue-400 hover:underline"
                        >
                          {cat}
                        </Link>
                        <div className="flex-1">
                          <div className="h-6 overflow-hidden rounded-lg bg-slate-800">
                            <div
                              className="h-full rounded-lg bg-blue-600/60"
                              style={{
                                width: `${(count / maxCount) * 100}%`,
                                minWidth: "1.5rem",
                              }}
                            />
                          </div>
                        </div>
                        <span className="w-16 text-right text-sm text-slate-300">
                          {count.toLocaleString("ko-KR")}건
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          <AppFooter />
        </div>
      </div>
    </main>
  );
}
