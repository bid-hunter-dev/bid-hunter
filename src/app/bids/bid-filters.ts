import { toBidTimestamp } from "../lib/bid-dates";
import { selectOpenOpportunities } from "../lib/bid-opportunities";
import { supabase } from "../lib/supabase";

type SearchParams = Record<string, string | string[] | undefined>;

export const deadlines = [
  { value: "open", label: "마감 전" },
  { value: "week", label: "7일 이내 마감" },
  { value: "month", label: "30일 이내 마감" },
  { value: "closed", label: "마감" },
] as const;

export const scores = [70, 75, 80, 85, 90] as const;

export const sorts = [
  { value: "published", label: "최신 공고순" },
  { value: "deadline", label: "마감일 빠른 순" },
  { value: "score", label: "AI 점수 높은 순" },
] as const;

export function readBidFilters(params: SearchParams) {
  const promising = params.view === "promising";
  const deadline = deadlines.find(({ value }) => value === params.deadline)?.value;

  return {
    promising,
    analysis: !promising && (params.analysis === "pending" || params.analysis === "done") ? params.analysis : undefined,
    term: typeof params.q === "string" ? params.q.trim().slice(0, 100) : "",
    category: typeof params.category === "string" ? params.category.slice(0, 200) : "",
    deadline: promising && (deadline === "closed" || deadline === "open") ? undefined : deadline,
    score: scores.find((score) => String(score) === params.score),
    sort: sorts.find(({ value }) => value === params.sort)?.value,
  };
}

export type BidFilters = ReturnType<typeof readBidFilters>;

export function bidListHref(filters: BidFilters, page = 1) {
  const params = new URLSearchParams();
  if (filters.promising) params.set("view", "promising");
  if (filters.category) params.set("category", filters.category);
  if (filters.analysis) params.set("analysis", filters.analysis);
  if (filters.term) params.set("q", filters.term);
  if (filters.deadline) params.set("deadline", filters.deadline);
  if (filters.score) params.set("score", String(filters.score));
  if (filters.sort) params.set("sort", filters.sort);
  if (page > 1) params.set("page", String(page));
  return params.size ? "/bids?" + params.toString() : "/bids";
}

export function selectBids(filters: BidFilters, now: Date) {
  const timestamp = toBidTimestamp(now);
  const query = filters.promising
    ? selectOpenOpportunities(timestamp, { count: "exact" })
    : supabase.from("bid_search").select("*", { count: "exact" });

  if (filters.category) {
    query.eq("business_category", filters.category);
    if (!filters.promising) query.eq("is_analyzed", true);
  }

  if (filters.analysis === "pending") query.not("is_analyzed", "is", true);
  if (filters.analysis === "done" && !filters.category && !filters.score) query.eq("is_analyzed", true);

  if (filters.term) {
    // Escape regex syntax, then quote the literal for the PostgREST OR filter.
    const literal = filters.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const quoted = '"' + literal.replace(/["\\]/g, "\\$&") + '"';
    query.or("title.imatch." + quoted + ",organization.imatch." + quoted);
  }

  if (filters.deadline === "closed") query.lte("deadline", timestamp);
  if (filters.deadline && filters.deadline !== "closed" && !filters.promising) {
    query.gt("deadline", timestamp);
  }
  if (filters.deadline === "week" || filters.deadline === "month") {
    const days = filters.deadline === "week" ? 7 : 30;
    query.lte("deadline", toBidTimestamp(new Date(now.getTime() + days * 86_400_000)));
  }

  if (filters.score) {
    query.gte("opportunity_score", filters.score);
    if (!filters.promising && !filters.category) query.eq("is_analyzed", true);
  }

  const sort = filters.sort ?? (filters.promising ? "score" : "published");
  if (sort === "deadline") query.order("deadline", { ascending: true, nullsFirst: false });
  if (sort === "score") query.order("opportunity_score", { ascending: false, nullsFirst: false });

  return query
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("bid_id", { ascending: false })
    .order("bid_order", { ascending: false });
}
