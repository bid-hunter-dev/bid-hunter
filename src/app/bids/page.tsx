import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getIndustryCounts } from "../lib/bid-industries";
import { opportunityScoreThreshold } from "../lib/bid-opportunities";
import { getPageSize } from "../lib/bid-settings";
import { bidListHref, deadlines, readBidFilters, scores, selectBids, sorts } from "./bid-filters";
import { BidResults } from "./bid-results";
import { AppSidebar } from "../components/app-sidebar";
import { AppFooter } from "../components/app-footer";
import { ExportButton } from "./export-button";

export const instant = false;

const inputStyle = "w-full min-w-0 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white";

export default async function BidsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();

  const [params, pageSize] = await Promise.all([searchParams, getPageSize()]);
  const filters = readBidFilters(params);
  const { promising, term, category, deadline, score, sort, analysis } = filters;
  const requestedPage = Number(typeof params.page === "string" ? params.page : 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? Math.min(requestedPage, 100000)
    : 1;
  const from = (page - 1) * pageSize;
  const now = new Date();

  const [result, industries] = await Promise.all([
    selectBids(filters, now).range(from, from + pageSize - 1),
    getIndustryCounts(now),
  ]);
  const { data, count, error } = result;

  if (error?.code === "PGRST103" && page > 1) redirect(bidListHref(filters));
  if (error) throw new Error(error.message);

  const bids = data ?? [];
  const totalCount = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  if (page > totalPages) redirect(bidListHref(filters, totalPages));

  const categories = [...industries.keys()].filter((name): name is string => name !== null);
  if (category && !categories.includes(category)) categories.push(category);
  categories.sort((a, b) => a.localeCompare(b, "ko-KR"));
  const isFiltered = Boolean(term || category || deadline || score || analysis);
  const resetHref = promising ? "/bids?view=promising" : "/bids";

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AppSidebar />
      <div className="md:ml-64">
      <div className="p-4 sm:p-6 lg:p-10">
      <Link href="/dashboard" className="text-sm text-blue-400 hover:text-blue-300">← 대시보드 돌아가기</Link>
      <header className="mb-6 mt-6">
        <h1 className="text-3xl font-bold">{promising ? "AI 유망 사업" : "전체 입찰공고"}</h1>
        {promising && (
          <p className="mt-3 text-sm text-slate-400">
            AI 분석을 마친 마감 전 공고 중 사업기회 점수가 {opportunityScoreThreshold}점 이상인 공고입니다.
          </p>
        )}
      </header>

      <nav aria-label="공고 목록" className="mb-4 flex flex-wrap gap-3 text-sm">
        {[
          { label: "전체 입찰공고", isPromising: false },
          { label: "AI 유망 사업", isPromising: true },
        ].map(({ label, isPromising }) => (
          <Link
            key={label}
            href={bidListHref({
              ...filters,
              promising: isPromising,
              analysis: isPromising ? undefined : analysis,
              deadline: isPromising && (deadline === "open" || deadline === "closed") ? undefined : deadline,
            })}
            aria-current={promising === isPromising ? "page" : undefined}
            className="rounded-lg border border-slate-700 px-4 py-2 text-slate-300 hover:bg-slate-800 aria-[current=page]:border-blue-500 aria-[current=page]:text-blue-400"
          >
            {label}
          </Link>
        ))}
      </nav>

      <form
        key={bidListHref(filters)}
        action="/bids"
        method="get"
        role="search"
        aria-label="입찰공고 검색 및 필터"
        className="mb-6 space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-6"
      >
        {promising && <input type="hidden" name="view" value="promising" />}
        <label htmlFor="bid-search" className="block space-y-2 text-sm text-slate-300">
          <span>공고명 또는 발주기관</span>
          <input id="bid-search" name="q" type="search" defaultValue={term} maxLength={100} className={inputStyle} />
        </label>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-2 text-sm text-slate-300">
            <span className="block">마감 상태</span>
            <select name="deadline" defaultValue={deadline ?? ""} className={inputStyle}>
              <option value="">{promising ? "마감 전 전체" : "전체"}</option>
              {deadlines.filter(({ value }) => !promising || value === "week" || value === "month").map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span className="block">AI 점수</span>
            <select name="score" defaultValue={score ?? ""} className={inputStyle}>
              <option value="">{promising ? opportunityScoreThreshold + "점 이상" : "전체"}</option>
              {scores.filter((value) => !promising || value > opportunityScoreThreshold).map((value) => (
                <option key={value} value={value}>{value}점 이상</option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span className="block">사업 분류</span>
            <select name="category" defaultValue={category} className={inputStyle}>
              <option value="">전체</option>
              {categories.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          {!promising && (
            <label className="space-y-2 text-sm text-slate-300">
              <span className="block">분석 상태</span>
              <select name="analysis" defaultValue={analysis ?? ""} className={inputStyle}>
                <option value="">전체</option>
                <option value="done">분석 완료</option>
                <option value="pending">분석 대기</option>
              </select>
            </label>
          )}
          <label className="space-y-2 text-sm text-slate-300">
            <span className="block">정렬</span>
            <select name="sort" defaultValue={sort ?? ""} className={inputStyle}>
              <option value="">{promising ? "기본 · AI 점수 높은 순" : "기본 · 최신 공고순"}</option>
              {sorts.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-500">검색</button>
          {term && (
            <Link href={bidListHref({ ...filters, term: "" })} className="text-sm text-blue-400 hover:text-blue-300">
              검색어 지우기
            </Link>
          )}
          {(isFiltered || sort) && (
            <Link href={resetHref} className="text-sm text-blue-400 hover:text-blue-300">검색 및 필터 초기화</Link>
          )}
        </div>
      </form>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <h2 className="text-sm text-slate-300">{isFiltered ? "검색 결과" : promising ? "유망 공고" : "전체 수집 공고"}</h2>
          <p className="text-xl font-bold text-blue-400">{totalCount.toLocaleString("ko-KR")}건</p>
        </div>
        {totalCount > 0 && (
          <ExportButton
            searchParams={new URLSearchParams({
              ...(category ? { category } : {}),
              ...(deadline ? { deadline } : {}),
              ...(promising ? { view: "promising" } : {}),
            }).toString()}
          />
        )}
      </div>

      {bids.length ? <BidResults bids={bids} returnTo={bidListHref(filters, page)} /> : (
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
          <p className="text-slate-300">
            {isFiltered ? "검색 조건에 맞는 입찰공고가 없습니다." : promising
              ? "현재 마감 전인 유망 공고가 없습니다." : "표시할 입찰공고가 없습니다."}
          </p>
          {isFiltered && (
            <Link href={resetHref} className="mt-4 inline-block text-sm text-blue-400 hover:text-blue-300">
              전체 결과 보기
            </Link>
          )}
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="공고 목록 페이지" className="mt-8 flex items-center justify-center gap-5">
          {page > 1 && (
            <Link href={bidListHref(filters, page - 1)} rel="prev" className="rounded-lg bg-slate-800 px-4 py-2 hover:bg-slate-700">
              이전
            </Link>
          )}
          <span className="whitespace-nowrap text-sm text-slate-400">{page} / {totalPages} 페이지</span>
          {page < totalPages && (
            <Link href={bidListHref(filters, page + 1)} rel="next" className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-500">
              다음
            </Link>
          )}
        </nav>
      )}
      <AppFooter />
      </div>
      </div>
    </main>
  );
}
