import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BidAnalysis } from "../../bid-analysis";
import { formatBidDate, readBidDate } from "../../lib/bid-dates";
import { bidDetailReturn, isBidQueryValue } from "../../lib/bid-detail";
import { officialNoticeUrl } from "../../lib/bid-sources";
import { OfficialSources } from "./official-sources";
import { supabase } from "../../lib/supabase";
import { SaveBidButton } from "../../saved/saved-bids";
import { AppSidebar } from "../../components/app-sidebar";
import { AppFooter } from "../../components/app-footer";
import { ShareButton } from "./share-button";
import { BidPrediction } from "./bid-prediction";
import { EstimationRateCalculator } from "../../tools/estimation-rate/calculator";

export const instant = false;

export default async function BidDetailPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string | string[]; order?: string | string[]; returnTo?: string | string[] }>;
}) {
  await connection();
  const { id, order, returnTo } = await searchParams;
  if (!isBidQueryValue(id) || (order !== undefined && !isBidQueryValue(order))) notFound();

  const query = supabase
    .from("bid_search")
    .select("bid_id, bid_order, title, organization, deadline, published_at, estimated_price, is_analyzed, opportunity_score, entry_difficulty, business_category, contract_type, recommendation_reason, risk_factors, required_qualifications, url")
    .eq("bid_id", id);
  if (order === undefined) query.is("bid_order", null);
  else query.eq("bid_order", order);

  const { data: bid, error } = await query.maybeSingle();
  if (error) throw new Error(error.message);
  if (!bid) notFound();

  const back = bidDetailReturn(returnTo);
  const officialHref = officialNoticeUrl(bid.url, String(bid.bid_id), bid.bid_order == null ? null : String(bid.bid_order));
  const title = bid.title ?? "제목 없음";
  const deadline = readBidDate(bid.deadline);
  const deadlineStatus = deadline ? (deadline.getTime() > new Date().getTime() ? "마감 전" : "마감") : "마감일 미등록";
  const fields = [
    ["공고 번호", [bid.bid_id, bid.bid_order].filter((value) => value != null).join(" / ")],
    ["발주기관", bid.organization ?? "정보 없음"],
    ["공고일 (한국 시간)", formatBidDate(bid.published_at)],
    ["마감일 (한국 시간)", formatBidDate(bid.deadline)],
    ["추정금액", bid.estimated_price == null ? "정보 없음" : Number(bid.estimated_price).toLocaleString("ko-KR") + "원"],
    ["계약 방식", bid.contract_type ?? "정보 없음"],
    ["사업 분류", bid.business_category ?? "미분류"],
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AppSidebar />
      <div className="md:ml-64">
      <div className="p-4 sm:p-6 lg:p-10">
      <div className="mx-auto max-w-5xl">
        <Link href={back.href} className="text-sm text-blue-400 hover:text-blue-300">
          ← {back.label} 돌아가기
        </Link>
        <header className="mb-6 mt-6">
          <p className="text-sm font-medium text-blue-400">{deadlineStatus}</p>
          <h1 className="mt-2 break-words text-3xl font-bold">{title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <SaveBidButton bid={{
              id: JSON.stringify([bid.bid_id, bid.bid_order]),
              title,
              organization: bid.organization ?? null,
              deadline: bid.deadline ?? null,
              url: bid.url ?? null,
            }} />
            <ShareButton title={title} />
            {officialHref && (
              <a
                href={officialHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-500"
              >
                나라장터 원본 공고 ↗
              </a>
            )}
          </div>
        </header>

        <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">공고 정보</h2>
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {fields.map(([label, value]) => (
              <div key={label} className="space-y-1">
                <dt className="text-slate-400">{label}</dt>
                <dd className="break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-semibold">AI 분석</h2>
          {bid.is_analyzed ? (
            <>
              <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                <div>
                  <dt className="text-slate-400">사업기회 점수</dt>
                  <dd className="mt-1 font-semibold text-green-400">
                    {bid.opportunity_score == null ? "정보 없음" : bid.opportunity_score + "점"}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">진입 난이도</dt>
                  <dd className="mt-1">{bid.entry_difficulty ?? "정보 없음"}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-slate-400">
                AI는 공고 기본 정보를 바탕으로 검토 의견을 작성합니다. 자격과 제한 조건은 원문에서 직접 확인하세요.
              </p>
              <BidAnalysis
                sourceAnchor="#official-sources"
                recommendation={bid.recommendation_reason}
                risks={bid.risk_factors}
                qualifications={bid.required_qualifications}
              />
              <BidPrediction
                opportunityScore={bid.opportunity_score}
                entryDifficulty={bid.entry_difficulty}
                estimatedPrice={bid.estimated_price}
              />
              <EstimationRateCalculator
                initialEstimatedPrice={bid.estimated_price == null ? null : Number(bid.estimated_price)}
                compact
              />
            </>
          ) : (
            <p className="mt-3 text-sm text-slate-300">이 공고는 AI 분석 대기 중입니다.</p>
          )}
        </section>

        <OfficialSources
          id={String(bid.bid_id)}
          order={bid.bid_order == null ? null : String(bid.bid_order)}
          officialHref={officialHref}
        />
      </div>
      <AppFooter />
      </div>
      </div>
    </main>
  );
}
