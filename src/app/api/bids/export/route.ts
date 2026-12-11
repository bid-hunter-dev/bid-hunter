import { createClient } from "../../../lib/supabase-server";
import { supabase } from "../../../lib/supabase";
import { type NextRequest, NextResponse } from "next/server";

const exportCooldowns = new Map<string, number>();

export async function GET(request: NextRequest) {
  const authClient = await createClient();
  const {
    data: { user },
  } = await authClient.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const lastExport = exportCooldowns.get(user.id) ?? 0;
  if (Date.now() - lastExport < 10_000) {
    return NextResponse.json({ error: "너무 자주 요청했습니다. 10초 후 다시 시도해주세요." }, { status: 429 });
  }
  exportCooldowns.set(user.id, Date.now());

  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category");
  const deadline = searchParams.get("deadline");
  const promising = searchParams.get("view") === "promising";

  let query = supabase
    .from("bid_search")
    .select(
      "bid_id, bid_order, title, organization, deadline, published_at, estimated_price, opportunity_score, entry_difficulty, business_category, contract_type, url",
    )
    .order("published_at", { ascending: false })
    .limit(500);

  if (category) query = query.eq("business_category", category);

  const now = new Date().toISOString().replace("T", " ").slice(0, 19);
  if (deadline === "open") query = query.gt("deadline", now);
  if (promising) {
    query = query.gt("deadline", now).gte("opportunity_score", 70).eq("is_analyzed", true);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const header =
    "공고번호,차수,공고명,발주기관,마감일,공고일,추정금액,AI점수,진입난이도,사업분류,계약방식,URL";
  const rows = (data ?? []).map((bid) =>
    [
      bid.bid_id,
      bid.bid_order ?? "",
      `"${(bid.title ?? "").replace(/"/g, '""')}"`,
      `"${(bid.organization ?? "").replace(/"/g, '""')}"`,
      bid.deadline ?? "",
      bid.published_at ?? "",
      bid.estimated_price ?? "",
      bid.opportunity_score ?? "",
      bid.entry_difficulty ?? "",
      bid.business_category ?? "",
      bid.contract_type ?? "",
      bid.url ?? "",
    ].join(","),
  );

  const bom = "﻿";
  const csv = bom + header + "\n" + rows.join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="bidhunter-export-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
