import Link from "next/link";
import { formatBidDate } from "../lib/bid-dates";
import { bidDetailHref } from "../lib/bid-detail";
import { opportunityScoreThreshold } from "../lib/bid-opportunities";
import { SaveBidButton } from "../saved/saved-bids";

type BidRow = {
  bid_id: string | number;
  bid_order: string | number | null;
  title: string | null;
  organization: string | null;
  estimated_price: string | number | null;
  deadline: string | null;
  opportunity_score: number | null;
  is_analyzed: boolean | null;
  url: string | null;
};

const columns = ["공고명", "발주기관", "추정금액", "마감일", "AI 점수", "분석 상태", "원본 공고", "관심 공고"];
const cell = "min-w-0 break-words px-4 py-2 lg:px-3 lg:py-4";
const mobileLabel = "mb-1 block text-xs text-slate-400 lg:hidden";

export function BidResults({ bids, returnTo }: { bids: BidRow[]; returnTo: string }) {
  return (
    <div className="lg:overflow-x-auto lg:rounded-xl lg:border lg:border-slate-800 lg:bg-slate-900">
      <table role="table" aria-label="입찰공고 검색 결과" className="block w-full text-left text-sm lg:table">
        <thead role="rowgroup" className="sr-only bg-slate-800 text-slate-300 lg:not-sr-only lg:table-header-group">
          <tr role="row">
            {columns.map((column) => (
              <th key={column} role="columnheader" scope="col" className="whitespace-nowrap px-3 py-4">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block space-y-3 lg:table-row-group lg:space-y-0">
          {bids.map((bid) => {
            const id = JSON.stringify([bid.bid_id, bid.bid_order]);
            const title = bid.title ?? "제목 없음";
            const detailHref = bidDetailHref(bid.bid_id, bid.bid_order, returnTo);
            return (
              <tr
                key={id}
                role="row"
                className="grid grid-cols-2 rounded-xl border border-slate-800 bg-slate-900 py-2 lg:table-row lg:rounded-none lg:border-0 lg:border-t lg:bg-transparent lg:hover:bg-slate-800/50"
              >
                <th role="rowheader" scope="row" className={`${cell} col-span-2 text-left font-medium text-blue-400 lg:min-w-48`}>
                  {detailHref ? <Link href={detailHref} className="hover:underline">{title}</Link> : title}
                </th>
                <td role="cell" className={`${cell} text-slate-300`}>
                  <span className={mobileLabel} aria-hidden="true">발주기관</span>
                  {bid.organization ?? "—"}
                </td>
                <td role="cell" className={cell}>
                  <span className={mobileLabel} aria-hidden="true">추정금액</span>
                  {bid.estimated_price != null ? Number(bid.estimated_price).toLocaleString("ko-KR") + "원" : "—"}
                </td>
                <td role="cell" className={`${cell} text-slate-300`}>
                  <span className={mobileLabel} aria-hidden="true">마감일</span>
                  {formatBidDate(bid.deadline, "—")}
                </td>
                <td role="cell" className={cell}>
                  <span className={mobileLabel} aria-hidden="true">AI 점수</span>
                  <span className={bid.opportunity_score == null ? "text-slate-500" :
                    bid.opportunity_score >= opportunityScoreThreshold ? "font-bold text-green-400" : "text-yellow-400"}>
                    {bid.opportunity_score == null ? "—" : bid.opportunity_score + "점"}
                  </span>
                </td>
                <td role="cell" className={cell}>
                  <span className={bid.is_analyzed
                    ? "inline-block whitespace-nowrap rounded-lg bg-green-900/50 px-2 py-1 text-green-400"
                    : "inline-block whitespace-nowrap rounded-lg bg-slate-800 px-2 py-1 text-slate-300"}>
                    {bid.is_analyzed ? "분석 완료" : "분석 대기"}
                  </span>
                </td>
                <td role="cell" className={cell}>
                  {bid.url && /^https?:\/\//i.test(bid.url) ? (
                    <a href={bid.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                      공고 보기 ↗
                    </a>
                  ) : <span className="text-slate-500">—</span>}
                </td>
                <td role="cell" className={cell}>
                  <SaveBidButton bid={{
                    id,
                    title,
                    organization: bid.organization ?? null,
                    deadline: bid.deadline ?? null,
                    url: bid.url ?? null,
                  }} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
