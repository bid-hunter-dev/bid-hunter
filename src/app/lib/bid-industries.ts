import { readBidDate } from "./bid-dates";
import { opportunityScoreThreshold } from "./bid-opportunities";
import { supabase } from "./supabase";

export async function getIndustryCounts(now: Date) {
  const groups = new Map<string | null, {
    analyzed: number;
    open: number;
    promising: number;
  }>();
  const batchSize = 500;

  for (let offset = 0; ; offset += batchSize) {
    const { data, error } = await supabase
      .from("bid_search")
      .select("business_category, deadline, opportunity_score")
      .eq("is_analyzed", true)
      .order("bid_id")
      .order("bid_order")
      .range(offset, offset + batchSize - 1);
    if (error) throw new Error(error.message);

    for (const bid of data) {
      const category = bid.business_category?.trim() ? bid.business_category : null;
      const group = groups.get(category) ?? { analyzed: 0, open: 0, promising: 0 };
      group.analyzed++;

      const deadline = readBidDate(bid.deadline);
      if (deadline && deadline > now) {
        group.open++;
        if (bid.opportunity_score >= opportunityScoreThreshold) group.promising++;
      }
      groups.set(category, group);
    }

    if (data.length < batchSize) return groups;
  }
}
