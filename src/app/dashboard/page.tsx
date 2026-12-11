import { supabase } from "../lib/supabase";
import { connection } from "next/server";
import Link from "next/link";
import { BidAnalysis } from "../bid-analysis";
import { bidDetailHref } from "../lib/bid-detail";
import { formatBidDate, toBidTimestamp } from "../lib/bid-dates";
import { SaveBidButton } from "../saved/saved-bids";
import {
  opportunitiesHref,
  opportunityScoreThreshold,
  selectOpenOpportunities,
} from "../lib/bid-opportunities";
import { AppSidebar } from "../components/app-sidebar";
import { AppFooter } from "../components/app-footer";

export const instant = false;
export default async function DashboardPage() {
  await connection();

  const now = toBidTimestamp(new Date());

  const [total, analyzed, promising, active, activeAnalyzed] =
    await Promise.all([
      supabase.from("bid_search")
        .select("*", { count: "exact", head: true }),

      supabase.from("bid_search")
        .select("*", { count: "exact", head: true })
        .eq("is_analyzed", true),

      selectOpenOpportunities(now, { count: "exact", head: true }),

      supabase.from("bid_search")
        .select("*", { count: "exact", head: true })
        .gt("deadline", now),
      supabase.from("bid_search")
        .select("*", { count: "exact", head: true })
        .gt("deadline", now)
        .eq("is_analyzed", true),
    ]);

  for (const result of [total, analyzed, promising, active, activeAnalyzed]) {
    if (result.error) {
      throw new Error(result.error.message);
    }
  }
  const { data: recommendedBids, error: recommendedError } =
    await selectOpenOpportunities(now)
      .order("opportunity_score", { ascending: false })
      .limit(10);

  if (recommendedError) {
    throw new Error(recommendedError.message);
  }
  const totalCount = total.count ?? 0;
  const analyzedCount = analyzed.count ?? 0;
  const pendingCount = totalCount - analyzedCount;

  const progress = totalCount > 0
    ? (analyzedCount / totalCount * 100).toFixed(1)
    : "0.0";

  const stats = [
    { label: "전체 입찰공고", value: totalCount.toLocaleString() },
    { label: "AI 분석 완료", value: analyzedCount.toLocaleString() },
    { label: "유망 사업기회", value: (promising.count ?? 0).toLocaleString() },
    { label: "진행 중인 입찰", value: (active.count ?? 0).toLocaleString() },
  ];
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AppSidebar />
      <div className="md:ml-64">
        <section className="p-4 sm:p-6 lg:p-10">
          <header className="mb-10">
            <p className="text-sm text-blue-400">
              AI PROCUREMENT INTELLIGENCE
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              사업기회 분석 대시보드
            </h2>

            <p className="mt-3 text-slate-400">
              나라장터 입찰공고를 AI로 분석하고
              새로운 사업기회를 발견하세요.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-800 bg-slate-900 p-6"
              >
                <p className="text-sm text-slate-400">
                  {stat.label}
                </p>

                <p className="mt-4 text-3xl font-bold text-blue-400">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-bold">
              AI 분석 현황
            </h3>

            <div className="mt-6 flex justify-between text-sm">
              <span className="text-slate-400">
                전체 공고 분석 진행률
              </span>
              <span>{progress}%</span>
            </div>

            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full bg-blue-500" style={{ width: `${progress}%` }} />
            </div>

            <p className="mt-4 text-sm text-slate-400">
              전체 분석 대기 {pendingCount.toLocaleString()}건
            </p>
            <p className="mt-2 text-sm text-slate-300">
              마감 전 공고 {active.count?.toLocaleString("ko-KR") ?? "0"}건 중 {activeAnalyzed.count?.toLocaleString("ko-KR") ?? "0"}건 분석 완료
            </p>
            <Link
              href={{ pathname: "/bids", query: { deadline: "open", analysis: "pending", sort: "deadline" } }}
              className="mt-3 inline-block text-sm text-blue-400 hover:underline"
            >
              마감 전 분석 대기 공고 보기 →
            </Link>
          </div>

          <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-bold">
              AI 추천 사업기회
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              사업기회 점수 {opportunityScoreThreshold}점 이상인 마감 전 입찰공고
            </p>
            <Link
              href={opportunitiesHref}
              className="mt-3 inline-block text-sm text-blue-400 hover:text-blue-300"
            >
              AI 유망 사업 전체 보기 →
            </Link>

            <div className="mt-6 space-y-4">
              {recommendedBids?.map((bid) => {
                const detailHref = bidDetailHref(bid.bid_id, bid.bid_order, "/dashboard");
                return (
                  <div
                    key={`${bid.bid_id}-${bid.bid_order}`}
                    className="rounded-xl border border-slate-700 bg-slate-950 p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="text-lg font-bold text-blue-400">
                        {detailHref ? (
                          <Link href={detailHref} className="hover:underline">{bid.title ?? "제목 없음"}</Link>
                        ) : bid.title ?? "제목 없음"}
                      </h4>

                      <span className="shrink-0 rounded-lg bg-green-900 px-3 py-2 font-bold text-green-400">
                        {bid.opportunity_score}점
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                      <p className="text-slate-300">
                        발주기관: {bid.organization ?? "정보 없음"}
                      </p>
                      <p className="text-slate-300">
                        추정금액: {bid.estimated_price != null
                          ? Number(bid.estimated_price).toLocaleString("ko-KR") + "원"
                          : "정보 없음"}
                      </p>
                      <p className="text-slate-300">
                        마감일: {formatBidDate(bid.deadline)}
                      </p>
                      <p className="text-slate-300">
                        진입 난이도: {bid.entry_difficulty ?? "정보 없음"}
                      </p>
                      <p className="text-slate-300">
                        사업 분류: {bid.business_category ?? "미분류"}
                      </p>
                      <p className="text-slate-300">
                        계약 방식: {bid.contract_type ?? "정보 없음"}
                      </p>
                    </div>

                    <BidAnalysis
                      recommendation={bid.recommendation_reason}
                      risks={bid.risk_factors}
                      qualifications={bid.required_qualifications}
                    />

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <SaveBidButton
                        bid={{
                          id: JSON.stringify([bid.bid_id, bid.bid_order]),
                          title: bid.title ?? "제목 없음",
                          organization: bid.organization ?? null,
                          deadline: bid.deadline ?? null,
                          url: bid.url ?? null,
                        }}
                      />
                      {bid.url && /^https?:\/\//i.test(bid.url) && (
                        <a
                          href={bid.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
                        >
                          나라장터 원본 공고 보기 ↗
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}

              {!recommendedBids?.length && (
                <p className="py-10 text-center text-slate-400">
                  현재 추천할 사업기회가 없습니다.
                </p>
              )}
            </div>
          </div>

          <AppFooter />
        </section>
      </div>
    </main>
  );
}
