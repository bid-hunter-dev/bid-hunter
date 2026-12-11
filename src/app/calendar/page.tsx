import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "../lib/supabase-server";
import { supabase } from "../lib/supabase";
import { AppSidebar } from "../components/app-sidebar";
import { AppFooter } from "../components/app-footer";
import { BidCalendar } from "./bid-calendar";
import { toBidTimestamp } from "../lib/bid-dates";

export const metadata = { title: "입찰 캘린더" };
export const instant = false;

export default async function CalendarPage() {
  await connection();
  const client = await createClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) redirect("/login");

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 2, 0);

  const { data: bids } = await supabase
    .from("bid_search")
    .select("bid_id, bid_order, title, organization, deadline, opportunity_score, estimated_price")
    .gte("deadline", toBidTimestamp(startOfMonth))
    .lte("deadline", toBidTimestamp(endOfMonth))
    .order("deadline", { ascending: true })
    .limit(200);

  const { data: savedBids } = await client
    .from("saved_bids")
    .select("bid_id")
    .eq("user_id", user.id);

  const savedIds = new Set((savedBids ?? []).map((b) => b.bid_id));

  const calendarBids = (bids ?? []).map((bid) => ({
    bidId: String(bid.bid_id),
    bidOrder: bid.bid_order != null ? String(bid.bid_order) : null,
    title: bid.title ?? "제목 없음",
    organization: bid.organization ?? "",
    deadline: bid.deadline ?? "",
    score: bid.opportunity_score,
    estimatedPrice: bid.estimated_price,
    isSaved: savedIds.has(String(bid.bid_id)),
  }));

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AppSidebar />
      <div className="md:ml-64">
        <div className="p-4 sm:p-6 lg:p-10">
          <header className="mb-8">
            <h1 className="text-3xl font-bold">입찰 캘린더</h1>
            <p className="mt-2 text-sm text-slate-400">
              마감일 기준으로 입찰공고를 한눈에 확인하세요. 관심 공고는 별표로 표시됩니다.
            </p>
          </header>
          <BidCalendar bids={calendarBids} />
          <AppFooter />
        </div>
      </div>
    </main>
  );
}
