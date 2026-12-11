const koreaOffset = 9 * 60 * 60 * 1000;

const koreaDateTime = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Seoul",
});

export function readBidDate(value: string | null | undefined) {
  if (!value) return null;
  const date = new Date(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(value) ? value : value + "+09:00");
  return Number.isFinite(date.getTime()) ? date : null;
}

export function formatBidDate(value: string | null | undefined, fallback = "정보 없음") {
  const date = readBidDate(value);
  return date ? koreaDateTime.format(date) : fallback;
}

// bid_search exposes 나라장터 timestamps as Korean local time without a zone.
export function toBidTimestamp(date: Date) {
  return new Date(date.getTime() + koreaOffset).toISOString().slice(0, -1);
}
