import { supabase } from "./supabase";

export const opportunityScoreThreshold = 70;
export const opportunitiesHref = "/bids?view=promising";

export function selectOpenOpportunities(
  now: string,
  options?: { count: "exact"; head?: boolean },
) {
  return supabase
    .from("bid_search")
    .select("*", options)
    .eq("is_analyzed", true)
    .gte("opportunity_score", opportunityScoreThreshold)
    .gt("deadline", now);
}
