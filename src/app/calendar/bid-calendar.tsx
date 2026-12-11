"use client";

import { useState } from "react";
import Link from "next/link";

interface CalendarBid {
  bidId: string;
  bidOrder: string | null;
  title: string;
  organization: string;
  deadline: string;
  score: number | null;
  estimatedPrice: number | string | null;
  isSaved: boolean;
}

function parseDate(deadline: string): Date | null {
  if (!deadline) return null;
  const d = new Date(deadline);
  return isNaN(d.getTime()) ? null : d;
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

export function BidCalendar({ bids }: { bids: CalendarBid[] }) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const bidsByDay = new Map<number, CalendarBid[]>();
  for (const bid of bids) {
    const d = parseDate(bid.deadline);
    if (d && d.getFullYear() === year && d.getMonth() === month) {
      const day = d.getDate();
      if (!bidsByDay.has(day)) bidsByDay.set(day, []);
      bidsByDay.get(day)!.push(bid);
    }
  }

  const prevMonth = () => {
    if (month === 0) { setYear(year - 1); setMonth(11); }
    else setMonth(month - 1);
    setSelectedDay(null);
  };

  const nextMonth = () => {
    if (month === 11) { setYear(year + 1); setMonth(0); }
    else setMonth(month + 1);
    setSelectedDay(null);
  };

  const selectedBids = selectedDay ? bidsByDay.get(selectedDay) ?? [] : [];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex items-center justify-between">
          <button type="button" onClick={prevMonth} className="rounded-lg bg-slate-800 px-4 py-2 text-sm hover:bg-slate-700">← 이전</button>
          <h2 className="text-xl font-bold">{year}년 {monthNames[month]}</h2>
          <button type="button" onClick={nextMonth} className="rounded-lg bg-slate-800 px-4 py-2 text-sm hover:bg-slate-700">다음 →</button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-sm">
          {["일", "월", "화", "수", "목", "금", "토"].map((d) => (
            <div key={d} className="py-2 text-xs font-medium text-slate-500">{d}</div>
          ))}
          {Array.from({ length: firstDay }, (_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const count = bidsByDay.get(day)?.length ?? 0;
            const isToday = day === now.getDate() && month === now.getMonth() && year === now.getFullYear();
            const isSelected = day === selectedDay;
            const hasSaved = bidsByDay.get(day)?.some((b) => b.isSaved);
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day === selectedDay ? null : day)}
                className={`relative rounded-lg p-2 text-sm transition-colors ${
                  isSelected ? "bg-blue-600 text-white" :
                  isToday ? "bg-blue-900/50 text-blue-400" :
                  count > 0 ? "bg-slate-800/50 text-white hover:bg-slate-700" :
                  "text-slate-500 hover:bg-slate-800/30"
                }`}
              >
                <span>{day}</span>
                {count > 0 && (
                  <span className={`mt-0.5 block text-xs ${isSelected ? "text-blue-200" : "text-blue-400"}`}>
                    {count}건
                  </span>
                )}
                {hasSaved && (
                  <span className="absolute right-1 top-1 text-xs text-yellow-400">★</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selectedDay && (
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-lg font-semibold">
            {month + 1}월 {selectedDay}일 마감 공고 ({selectedBids.length}건)
          </h3>
          <div className="mt-4 space-y-3">
            {selectedBids.length === 0 ? (
              <p className="text-sm text-slate-400">이 날 마감되는 공고가 없습니다.</p>
            ) : (
              selectedBids.map((bid) => (
                <Link
                  key={`${bid.bidId}-${bid.bidOrder}`}
                  href={`/bids/detail?id=${bid.bidId}${bid.bidOrder ? `&order=${bid.bidOrder}` : ""}&returnTo=/calendar`}
                  className="block rounded-lg border border-slate-700 bg-slate-950 p-4 hover:border-blue-500/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-blue-400">{bid.isSaved && "★ "}{bid.title}</p>
                      <p className="mt-1 text-xs text-slate-400">{bid.organization}</p>
                    </div>
                    {bid.score != null && (
                      <span className="shrink-0 rounded bg-green-900/50 px-2 py-1 text-xs font-bold text-green-400">
                        {bid.score}점
                      </span>
                    )}
                  </div>
                  {bid.estimatedPrice != null && (
                    <p className="mt-2 text-xs text-slate-300">
                      추정금액: {Number(bid.estimatedPrice).toLocaleString("ko-KR")}원
                    </p>
                  )}
                </Link>
              ))
            )}
          </div>
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1"><span className="text-yellow-400">★</span> 관심 공고</span>
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded bg-blue-900/50" /> 오늘</span>
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded bg-slate-800/50" /> 마감 공고 있음</span>
      </div>
    </div>
  );
}
