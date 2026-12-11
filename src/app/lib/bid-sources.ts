import "server-only";

export type BidSource = { label: string; href: string };

type SourceResult =
  | { state: "ready"; files: BidSource[] }
  | { state: "unconfigured" | "unavailable"; files: [] };

export function officialBidUrl(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value);
    if (url.username || url.password || url.port) return null;
    if (url.hostname !== "g2b.go.kr" && !url.hostname.endsWith(".g2b.go.kr")) return null;
    if (url.protocol === "http:") url.protocol = "https:";
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export function officialNoticeUrl(value: unknown, id: string, order: string | null) {
  const stored = officialBidUrl(value);
  if (stored) return stored;
  if (!/^[A-Z0-9-]{1,64}$/i.test(id) || order === null || !/^\d{1,3}$/.test(order)) return null;

  const url = new URL("https://www.g2b.go.kr/link/PNPE027_01/single/");
  url.searchParams.set("bidPbancNo", id);
  url.searchParams.set("bidPbancOrd", order.padStart(3, "0"));
  return url.href;
}

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

function revision(value: unknown) {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const text = String(value).trim();
  return /^\d+$/.test(text) ? text.replace(/^0+(?=\d)/, "") : null;
}

export function readOfficialFiles(items: unknown, id: string, order: string): BidSource[] {
  const collection = record(items)?.item ?? items;
  const rows = Array.isArray(collection) ? collection : collection ? [collection] : [];
  const expectedRevision = revision(order);
  if (expectedRevision === null) return [];

  const links = new Map<string, BidSource>();
  for (const raw of rows) {
    const notice = record(raw);
    if (!notice || String(notice.bidNtceNo ?? "").trim() !== id ||
      revision(notice.bidNtceOrd) !== expectedRevision) continue;

    const add = (value: unknown, filename: unknown, fallback: string) => {
      const href = officialBidUrl(value);
      if (!href || links.has(href)) return;
      const label = typeof filename === "string" ? filename.trim().slice(0, 180) : "";
      links.set(href, { label: label || fallback, href });
    };

    add(notice.stdNtceDocUrl, null, "표준 공고서");
    for (let number = 1; number <= 10; number++) {
      add(notice["ntceSpecDocUrl" + number], notice["ntceSpecFileNm" + number], "공고 첨부 " + number);
    }
  }
  return [...links.values()];
}

export async function getBidAttachments(id: string, order: string | null): Promise<SourceResult> {
  const key = process.env.G2B_SERVICE_KEY?.trim();
  if (!key) return { state: "unconfigured", files: [] };
  if (order === null || revision(order) === null) return { state: "ready", files: [] };

  // This is the service-notice operation used by the collection workflow.
  const url = new URL("https://apis.data.go.kr/1230000/ad/BidPublicInfoService02/getBidPblancListInfoServc02");
  url.search = new URLSearchParams({
    serviceKey: key,
    inqryDiv: "2",
    bidNtceNo: id,
    bidNtceOrd: order,
    pageNo: "1",
    numOfRows: "100",
    type: "json",
  }).toString();

  try {
    const result = await fetch(url, {
      next: { revalidate: 900 },
      redirect: "error",
      signal: AbortSignal.timeout(4000),
    });
    if (!result.ok) return { state: "unavailable", files: [] };

    const payload: unknown = await result.json();
    const response = record(record(payload)?.response);
    if (String(record(response?.header)?.resultCode) !== "00") {
      return { state: "unavailable", files: [] };
    }
    return { state: "ready", files: readOfficialFiles(record(response?.body)?.items, id, order) };
  } catch {
    return { state: "unavailable", files: [] };
  }
}
