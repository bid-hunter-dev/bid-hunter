"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { savedBidDetailHref } from "../lib/bid-detail";
import { SavedBidChange } from "./saved-bid-change";
import { useSavedBidUpdates } from "./use-saved-bid-updates";

type SavedBid = {
  id: string;
  title: string;
  organization: string | null;
  deadline: string | null;
  url: string | null;
};

const storageKey = "bid-hunter-saved-bids";
const changeEvent = "bid-hunter-saved-bids-change";

function subscribe(onChange: () => void) {
  const syncTabs = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) onChange();
  };
  window.addEventListener("storage", syncTabs);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", syncTabs);
    window.removeEventListener(changeEvent, onChange);
  };
}

function readStorage() {
  try {
    return window.localStorage.getItem(storageKey) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerSnapshot() {
  return null;
}

function readBids(raw: string): SavedBid[] {
  try {
    const data: unknown = JSON.parse(raw);
    return Array.isArray(data) ? data.filter((value): value is SavedBid =>
      value && typeof value.id === "string" && typeof value.title === "string" &&
      (value.organization === null || typeof value.organization === "string") &&
      (value.deadline === null || typeof value.deadline === "string") &&
      (value.url === null || typeof value.url === "string")
    ) : [];
  } catch {
    return [];
  }
}

function changeSavedBid(bid: SavedBid, save: boolean) {
  const bids = readBids(readStorage()).filter((item) => item.id !== bid.id);
  window.localStorage.setItem(storageKey, JSON.stringify(save ? [bid, ...bids] : bids));
  window.dispatchEvent(new Event(changeEvent));
}

export function SaveBidButton({ bid }: { bid: SavedBid }) {
  const raw = useSyncExternalStore(subscribe, readStorage, getServerSnapshot);
  const [error, setError] = useState(false);
  const isSaved = raw !== null && readBids(raw).some((item) => item.id === bid.id);

  return (
    <>
      <button
        type="button"
        aria-label={`관심 공고: ${bid.title}`}
        aria-pressed={isSaved}
        disabled={raw === null}
        className="rounded-lg border border-slate-700 px-3 py-1 text-sm text-blue-400 hover:bg-slate-800 aria-pressed:border-blue-500 disabled:opacity-60"
        onClick={() => {
          try {
            changeSavedBid(bid, !isSaved);
            setError(false);
          } catch {
            setError(true);
          }
        }}
      >
        {isSaved ? "저장됨" : "저장"}
      </button>
      {error && <p role="alert" className="mt-1 text-sm text-red-400">저장 상태를 변경할 수 없습니다.</p>}
    </>
  );
}

export function SavedBids() {
  const raw = useSyncExternalStore(subscribe, readStorage, getServerSnapshot);
  if (raw === null) return <p role="status" className="text-slate-400">관심 공고를 불러오는 중입니다.</p>;
  return <SavedBidList key={raw} raw={raw} />;
}

function SavedBidList({ raw }: { raw: string }) {
  const bids = useMemo(() => readBids(raw), [raw]);
  const ids = useMemo(() => bids.map(({ id }) => id), [bids]);
  const [error, setError] = useState(false);
  const [openedAt] = useState(Date.now);
  const { checking, result, refresh } = useSavedBidUpdates(ids);

  if (!bids.length) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <p>저장한 관심 공고가 없습니다.</p>
        <Link href="/bids" className="mt-3 inline-block text-sm text-blue-400 hover:text-blue-300">
          전체 입찰공고 보기 →
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-slate-400" role="status">
          {checking ? "최신 공고를 확인하고 있습니다." : result?.updates
            ? "최신 수집 공고와 비교했습니다."
            : "최신 공고를 확인하지 못해 저장한 정보를 표시합니다."}
        </p>
        <button
          type="button"
          onClick={refresh}
          disabled={checking}
          className="rounded-lg border border-slate-700 px-3 py-2 text-blue-400 hover:bg-slate-800 disabled:opacity-60"
        >
          변경 확인
        </button>
      </div>
      {error && <p role="alert" className="mb-4 text-sm text-red-400">공고를 삭제할 수 없습니다.</p>}
      <ul className="space-y-3">
        {bids.map((bid) => {
          const detailHref = savedBidDetailHref(bid.id);
          return (
            <li key={bid.id} className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5">
              <div className="space-y-1">
                <h2 className="font-semibold">
                  {detailHref ? (
                    <Link href={detailHref} className="text-blue-400 hover:underline">{bid.title}</Link>
                  ) : bid.title}
                </h2>
                <p className="text-sm text-slate-300">{bid.organization ?? "발주기관 정보 없음"}</p>
                <SavedBidChange
                  id={bid.id}
                  savedDeadline={bid.deadline}
                  updates={result?.updates ?? null}
                  checkedAt={result?.time ?? openedAt}
                />
                {bid.url && /^https?:\/\//i.test(bid.url) && (
                  <a href={bid.url} target="_blank" rel="noopener noreferrer" className="inline-block text-sm text-blue-400 hover:underline">
                    원본 공고 ↗
                  </a>
                )}
              </div>
              <button
                type="button"
                aria-label={`관심 공고에서 삭제: ${bid.title}`}
                className="rounded-lg border border-slate-700 px-3 py-1 text-sm text-slate-300 hover:bg-slate-800"
                onClick={() => {
                  try {
                    changeSavedBid(bid, false);
                    setError(false);
                  } catch {
                    setError(true);
                  }
                }}
              >
                삭제
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
