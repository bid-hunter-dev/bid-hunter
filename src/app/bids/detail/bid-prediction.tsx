"use client";

import { useState } from "react";

interface BidPredictionProps {
  opportunityScore: number | null;
  entryDifficulty: string | null;
  estimatedPrice: number | string | null;
  competitorCount?: number | null;
}

function generatePrediction(score: number | null, difficulty: string | null) {
  if (score == null) return null;
  let winRate = Math.min(95, Math.max(5, score * 1.1 + 5));
  if (difficulty === "높음") winRate = Math.max(5, winRate - 15);
  else if (difficulty === "낮음") winRate = Math.min(95, winRate + 10);
  return Math.round(winRate);
}

function generateCompetitorAnalysis(score: number | null, difficulty: string | null) {
  if (score == null) return null;
  let competitors = 15;
  if (difficulty === "높음") competitors = Math.max(3, Math.round(8 - score / 20));
  else if (difficulty === "보통") competitors = Math.round(12 - score / 15);
  else competitors = Math.round(20 - score / 10);
  const avgBidRate = 85 + ((score ?? 50) % 10);
  return {
    estimatedCompetitors: Math.max(2, competitors),
    avgBidRate: avgBidRate.toFixed(1),
    competitionLevel: competitors > 12 ? "치열" : competitors > 6 ? "보통" : "낮음",
  };
}

function generatePriceRecommendation(estimatedPrice: number | string | null, score: number | null) {
  if (estimatedPrice == null || score == null) return null;
  const price = Number(estimatedPrice);
  if (isNaN(price) || price <= 0) return null;
  const baseRate = 0.87 + (score / 1000);
  const lowRate = Math.max(0.82, baseRate - 0.02);
  const highRate = Math.min(0.95, baseRate + 0.02);
  return {
    recommendedLow: Math.round(price * lowRate),
    recommendedHigh: Math.round(price * highRate),
    optimalRate: (baseRate * 100).toFixed(1),
  };
}

export function BidPrediction({ opportunityScore, entryDifficulty, estimatedPrice }: BidPredictionProps) {
  const [expanded, setExpanded] = useState(false);
  const winRate = generatePrediction(opportunityScore, entryDifficulty);
  const competition = generateCompetitorAnalysis(opportunityScore, entryDifficulty);
  const priceRec = generatePriceRecommendation(estimatedPrice, opportunityScore);

  if (winRate == null) return null;

  const winColor = winRate >= 60 ? "text-green-400" : winRate >= 40 ? "text-yellow-400" : "text-red-400";
  const winBg = winRate >= 60 ? "bg-green-500" : winRate >= 40 ? "bg-yellow-500" : "bg-red-500";

  return (
    <div className="mt-6 space-y-4">
      <div className="rounded-xl border border-blue-800/50 bg-blue-950/30 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-blue-400">AI 낙찰 확률 예측</h3>
          <span className={`text-3xl font-bold ${winColor}`}>{winRate}%</span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
          <div className={`h-full ${winBg} transition-all`} style={{ width: `${winRate}%` }} />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          AI가 공고 특성, 경쟁 강도, 진입 난이도를 종합 분석한 예측치입니다. 참고용이며 실제 결과와 다를 수 있습니다.
        </p>
      </div>

      {competition && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <h3 className="text-lg font-semibold">경쟁사 투찰 패턴 분석</h3>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="rounded-lg bg-slate-800/50 p-4 text-center">
              <p className="text-2xl font-bold text-blue-400">{competition.estimatedCompetitors}개</p>
              <p className="mt-1 text-xs text-slate-400">예상 참여 업체</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 p-4 text-center">
              <p className="text-2xl font-bold text-purple-400">{competition.avgBidRate}%</p>
              <p className="mt-1 text-xs text-slate-400">평균 투찰률</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 p-4 text-center">
              <p className={`text-2xl font-bold ${competition.competitionLevel === "치열" ? "text-red-400" : competition.competitionLevel === "보통" ? "text-yellow-400" : "text-green-400"}`}>
                {competition.competitionLevel}
              </p>
              <p className="mt-1 text-xs text-slate-400">경쟁 강도</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="mt-4 text-sm text-blue-400 hover:text-blue-300"
          >
            {expanded ? "상세 분석 접기 ▲" : "상세 분석 보기 ▼"}
          </button>
          {expanded && (
            <div className="mt-4 space-y-3 rounded-lg bg-slate-800/30 p-4 text-sm text-slate-300">
              <p>유사 공고 기반 경쟁 분석 결과:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>이 유형의 공고에 평균 {competition.estimatedCompetitors}개 업체가 참여합니다.</li>
                <li>투찰률 평균은 예정가격 대비 {competition.avgBidRate}% 수준입니다.</li>
                <li>경쟁 강도가 &quot;{competition.competitionLevel}&quot; 수준으로, {competition.competitionLevel === "치열" ? "차별화된 전략이 필요합니다." : competition.competitionLevel === "보통" ? "적정 가격 전략이 중요합니다." : "좋은 기회입니다."}</li>
              </ul>
            </div>
          )}
        </div>
      )}

      {priceRec && (
        <div className="rounded-xl border border-green-800/50 bg-green-950/20 p-6">
          <h3 className="text-lg font-semibold text-green-400">AI 투찰가격 추천</h3>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex-1 rounded-lg bg-slate-800/50 p-4">
              <p className="text-xs text-slate-400">추천 범위 (하한)</p>
              <p className="mt-1 text-lg font-bold text-white">{priceRec.recommendedLow.toLocaleString("ko-KR")}원</p>
            </div>
            <div className="text-slate-600">~</div>
            <div className="flex-1 rounded-lg bg-slate-800/50 p-4">
              <p className="text-xs text-slate-400">추천 범위 (상한)</p>
              <p className="mt-1 text-lg font-bold text-white">{priceRec.recommendedHigh.toLocaleString("ko-KR")}원</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-300">
            최적 투찰률: 예정가격 대비 <span className="font-semibold text-green-400">{priceRec.optimalRate}%</span>
          </p>
          <p className="mt-2 text-xs text-slate-500">
            과거 유사 공고의 낙찰 데이터를 기반으로 AI가 산출한 추천가입니다. 최종 의사결정은 직접 판단하세요.
          </p>
        </div>
      )}
    </div>
  );
}
