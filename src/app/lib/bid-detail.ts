type BidIdentifier = string | number;

function isBidIdentifier(value: unknown): value is BidIdentifier {
  return (typeof value === "string" && value.length > 0 && value.length <= 128)
    || (typeof value === "number" && Number.isSafeInteger(value));
}

export function bidDetailHref(id: unknown, order: unknown, returnTo: string) {
  if (!isBidIdentifier(id) || (order != null && !isBidIdentifier(order))) return null;

  const query = new URLSearchParams({ id: String(id), returnTo });
  if (order != null) query.set("order", String(order));
  return "/bids/detail?" + query.toString();
}

export function savedBidDetailHref(savedId: string) {
  try {
    const key: unknown = JSON.parse(savedId);
    if (Array.isArray(key) && key.length === 2) return bidDetailHref(key[0], key[1], "/saved");
  } catch {
    // Older or invalid browser data can still display its saved title.
  }
  return null;
}

export function bidDetailReturn(value: unknown) {
  const fallback = { href: "/bids", label: "전체 입찰공고" };
  if (typeof value !== "string" || !value.startsWith("/") || value.length > 2048) return fallback;

  const origin = "https://bid-hunter.invalid";
  try {
    const url = new URL(value, origin);
    if (url.origin !== origin) return fallback;

    switch (url.pathname) {
      case "/":
        return { href: "/", label: "대시보드" };
      case "/saved":
        return { href: "/saved", label: "관심 공고" };
      case "/bids":
        return {
          href: "/bids" + url.search,
          label: url.searchParams.get("view") === "promising" ? "AI 유망 사업" : "공고 목록",
        };
      case "/calendar":
        return { href: "/calendar", label: "입찰 캘린더" };
      default:
        return fallback;
    }
  } catch {
    return fallback;
  }
}

export function isBidQueryValue(value: unknown): value is string {
  return typeof value === "string" && isBidIdentifier(value) && !/[\u0000-\u001f\u007f]/.test(value);
}
