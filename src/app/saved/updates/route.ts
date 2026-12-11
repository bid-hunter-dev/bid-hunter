import { supabase } from "../../lib/supabase";
import { readSavedBidKey, savedBidBatchSize, type PublicBidUpdate } from "../saved-bid-key";

export async function POST(request: Request) {
  const input: unknown = await request.json().catch(() => null);
  if (!Array.isArray(input) || input.length > savedBidBatchSize ||
    input.some((value) => typeof value !== "string" || value.length > 175)) {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  const ids = new Set<string>();
  for (const value of input) {
    const key = readSavedBidKey(value);
    if (key) ids.add(key.bidId);
  }

  const notices: PublicBidUpdate[] = [];
  if (!ids.size) return Response.json({ notices });
  const pageSize = 250;
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabase.from("bid_search")
      .select("bid_id, bid_order, title, deadline, notice_type")
      .in("bid_id", [...ids])
      .order("bid_id")
      .order("bid_order")
      .range(offset, offset + pageSize - 1);

    if (error) return Response.json({ error: "lookup_failed" }, { status: 502 });

    for (const row of data) {
      notices.push({
        bidId: String(row.bid_id),
        order: row.bid_order == null ? null : String(row.bid_order),
        title: row.title ?? null,
        deadline: row.deadline ?? null,
        noticeType: row.notice_type ?? null,
      });
    }

    if (data.length < pageSize) break;
  }

  return Response.json({ notices }, { headers: { "Cache-Control": "no-store" } });
}
