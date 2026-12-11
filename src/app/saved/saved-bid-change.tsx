import Link from "next/link";
import { formatBidDate, readBidDate } from "../lib/bid-dates";
import { bidDetailHref } from "../lib/bid-detail";
import { readSavedBidKey, type PublicBidUpdate } from "./saved-bid-key";

const urgentWindow = 48 * 60 * 60 * 1000;

export function SavedBidChange({
  id, savedDeadline, updates, checkedAt,
}: {
  id: string;
  savedDeadline: string | null;
  updates: Map<string, PublicBidUpdate[]> | null;
  checkedAt: number;
}) {
  const key = readSavedBidKey(id);
  const revisions = key ? updates?.get(key.bidId) ?? [] : [];
  const order = key?.order == null ? null : Number(key.order);
  const current = revisions.find((revision) =>
    order === null ? revision.order === null : revision.order !== null && Number(revision.order) === order
  );
  const newest = revisions.reduce<PublicBidUpdate | undefined>((latest, revision) => {
    if (revision.order === null || !/^\d+$/.test(revision.order)) return latest;
    const revisionOrder = Number(revision.order);
    if ((order !== null && revisionOrder <= order) || (latest && revisionOrder <= Number(latest.order))) return latest;
    return revision;
  }, undefined);

  const deadline = current ? current.deadline : savedDeadline;
  const deadlineTime = readBidDate(deadline)?.getTime();
  const originalTime = readBidDate(savedDeadline)?.getTime();
  const changed = !!current && (deadlineTime !== originalTime ||
    (deadlineTime === undefined && deadline !== savedDeadline));
  const status = deadlineTime === undefined ? null : deadlineTime <= checkedAt ? "마감"
    : deadlineTime - checkedAt <= urgentWindow ? "48시간 이내 마감" : null;
  const newerLink = newest ? bidDetailHref(newest.bidId, newest.order, "/saved") : null;

  return (
    <div className="space-y-2 text-sm text-slate-300">
      <p>마감일 {formatBidDate(deadline)}</p>
      {(status || changed || newerLink) && (
        <ul className="flex flex-wrap gap-2">
          {status && <li className="rounded bg-amber-950 px-2 py-1 text-amber-300">{status}</li>}
          {changed && <li className="rounded bg-blue-950 px-2 py-1 text-blue-300">마감일 변경</li>}
          {newest && newerLink && (
            <li>
              <Link href={newerLink} className="inline-block rounded bg-blue-950 px-2 py-1 text-blue-300 hover:underline">
                {/정정|변경/.test((newest.noticeType ?? "") + " " + (newest.title ?? ""))
                  ? "정정 공고 보기" : "새 공고 차수 보기"} ({newest.order})
              </Link>
            </li>
          )}
        </ul>
      )}
      {changed && <p className="text-xs text-slate-400">저장 당시 마감일 {formatBidDate(savedDeadline)}</p>}
      {newest && newerLink && <p className="text-xs text-slate-400">새 차수 마감일 {formatBidDate(newest.deadline)}</p>}
      {key && updates && !current && (
        <p className="text-xs text-slate-400">저장한 차수가 현재 수집 목록에 없습니다.</p>
      )}
    </div>
  );
}
