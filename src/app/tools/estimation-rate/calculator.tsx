"use client";

import { useState, useCallback } from "react";

interface EstimationRateCalculatorProps {
  initialEstimatedPrice?: number | null;
  compact?: boolean;
}

function formatNumber(num: number): string {
  return num.toLocaleString("ko-KR");
}

function parseInputNumber(value: string): number {
  return Number(value.replace(/[^0-9]/g, "")) || 0;
}

function calculateResults(estimatedPrice: number, bidRate: number) {
  const bidPrice = Math.round(estimatedPrice * (bidRate / 100));
  const lowerBound = estimatedPrice * 0.8;
  const upperBound = estimatedPrice * 1.0;
  const isInRange = bidPrice >= lowerBound && bidPrice <= upperBound;
  const a = estimatedPrice * 0.9;
  const assessmentRate = estimatedPrice > 0 ? (bidPrice / estimatedPrice) * 100 : 0;
  const deviationFromA = estimatedPrice > 0 ? ((bidPrice - a) / estimatedPrice) * 100 : 0;
  return { bidPrice, lowerBound, upperBound, isInRange, assessmentRate, deviationFromA };
}

export function EstimationRateCalculator({ initialEstimatedPrice, compact }: EstimationRateCalculatorProps) {
  const [estimatedPrice, setEstimatedPrice] = useState(
    initialEstimatedPrice ? String(initialEstimatedPrice) : ""
  );
  const [bidRate, setBidRate] = useState("89.5");
  const [customRates, setCustomRates] = useState<string[]>([]);
  const [newRate, setNewRate] = useState("");

  const price = parseInputNumber(estimatedPrice);
  const rate = parseFloat(bidRate) || 0;
  const result = price > 0 && rate > 0 ? calculateResults(price, rate) : null;

  const presetRates = [85, 87, 88, 89, 89.5, 90, 91, 92, 95];

  const addCustomRate = useCallback(() => {
    const r = parseFloat(newRate);
    if (r > 0 && r <= 100 && !customRates.includes(newRate)) {
      setCustomRates((prev) => [...prev, newRate]);
      setNewRate("");
    }
  }, [newRate, customRates]);

  const sectionClass = compact
    ? "rounded-xl border border-slate-800 bg-slate-900/60 p-5 mt-6"
    : "rounded-xl border border-slate-800 bg-slate-900 p-6";

  return (
    <div className={sectionClass}>
      <h2 className={compact ? "text-lg font-semibold mb-4" : "text-xl font-bold mb-6"}>
        {compact ? "사정율 계산기" : "사정율 자동 계산기"}
      </h2>
      {!compact && (
        <p className="text-sm text-slate-400 mb-6">
          추정가격과 투찰률을 입력하면 예정가격 범위, 투찰금액, 사정율을 자동으로 계산합니다.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm text-slate-400 mb-1">추정가격 (원)</label>
          <input
            type="text"
            inputMode="numeric"
            value={price > 0 ? formatNumber(price) : ""}
            onChange={(e) => setEstimatedPrice(e.target.value)}
            placeholder="예: 100,000,000"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">투찰률 (%)</label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="100"
            value={bidRate}
            onChange={(e) => setBidRate(e.target.value)}
            placeholder="89.5"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {presetRates.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setBidRate(String(r))}
            className={`rounded-md px-3 py-1 text-xs font-medium transition ${
              parseFloat(bidRate) === r
                ? "bg-blue-600 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
            }`}
          >
            {r}%
          </button>
        ))}
      </div>

      {result && (
        <div className="mt-6 space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-800/80 p-4 text-center">
              <p className="text-xs text-slate-400">투찰금액</p>
              <p className="mt-1 text-lg font-bold text-white">
                {formatNumber(result.bidPrice)}원
              </p>
            </div>
            <div className="rounded-lg bg-slate-800/80 p-4 text-center">
              <p className="text-xs text-slate-400">사정율</p>
              <p className="mt-1 text-lg font-bold text-blue-400">
                {result.assessmentRate.toFixed(2)}%
              </p>
            </div>
            <div className="rounded-lg bg-slate-800/80 p-4 text-center">
              <p className="text-xs text-slate-400">예정가격 범위 내</p>
              <p className={`mt-1 text-lg font-bold ${result.isInRange ? "text-green-400" : "text-red-400"}`}>
                {result.isInRange ? "범위 내" : "범위 밖"}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4">
            <h3 className="text-sm font-medium text-slate-300 mb-3">예정가격 범위 (추정가 기준)</h3>
            <div className="relative h-8 rounded-full bg-slate-700 overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-green-900/60 rounded-full"
                style={{ left: "0%", width: "100%" }}
              />
              <div
                className="absolute top-0 h-full bg-green-600/40 rounded-full"
                style={{ left: "80%", width: "20%" }}
              />
              {rate >= 70 && rate <= 110 && (
                <div
                  className="absolute top-0 h-full w-1 bg-blue-400 rounded"
                  style={{ left: `${((rate - 70) / 40) * 100}%` }}
                />
              )}
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>70%</span>
              <span className="text-green-400">80% (하한)</span>
              <span className="text-yellow-400">90% (기준)</span>
              <span className="text-green-400">100% (상한)</span>
              <span>110%</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-400">하한 (80%): </span>
                <span className="text-white">{formatNumber(result.lowerBound)}원</span>
              </div>
              <div>
                <span className="text-slate-400">상한 (100%): </span>
                <span className="text-white">{formatNumber(result.upperBound)}원</span>
              </div>
              <div>
                <span className="text-slate-400">기준 A값 (90%): </span>
                <span className="text-white">{formatNumber(Math.round(price * 0.9))}원</span>
              </div>
              <div>
                <span className="text-slate-400">A값 대비 편차: </span>
                <span className={result.deviationFromA >= 0 ? "text-green-400" : "text-red-400"}>
                  {result.deviationFromA >= 0 ? "+" : ""}{result.deviationFromA.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>

          {!compact && (
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4">
              <h3 className="text-sm font-medium text-slate-300 mb-3">투찰률 비교표</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-slate-400 border-b border-slate-700">
                      <th className="py-2 text-left">투찰률</th>
                      <th className="py-2 text-right">투찰금액</th>
                      <th className="py-2 text-right">사정율</th>
                      <th className="py-2 text-center">범위</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...presetRates, ...customRates.map(Number)]
                      .sort((a, b) => a - b)
                      .map((r) => {
                        const res = calculateResults(price, r);
                        const isCurrent = r === parseFloat(bidRate);
                        return (
                          <tr
                            key={r}
                            className={`border-b border-slate-700/50 ${isCurrent ? "bg-blue-900/20" : ""}`}
                          >
                            <td className={`py-2 ${isCurrent ? "text-blue-400 font-medium" : "text-slate-300"}`}>
                              {r}%
                            </td>
                            <td className="py-2 text-right text-white">{formatNumber(res.bidPrice)}원</td>
                            <td className="py-2 text-right text-blue-400">{res.assessmentRate.toFixed(2)}%</td>
                            <td className={`py-2 text-center ${res.isInRange ? "text-green-400" : "text-red-400"}`}>
                              {res.isInRange ? "O" : "X"}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={newRate}
                  onChange={(e) => setNewRate(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addCustomRate()}
                  placeholder="비교 투찰률 추가"
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addCustomRate}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-500"
                >
                  추가
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {!compact && (
        <div className="mt-6 rounded-lg bg-slate-800/30 p-4 text-xs text-slate-500 space-y-1">
          <p>※ 사정율 = (투찰금액 ÷ 추정가격) × 100</p>
          <p>※ 예정가격 범위: 추정가격의 ±3% 이내에서 복수예비가격 15개 중 4개를 추첨하여 산술평균으로 결정 (일반적 기준)</p>
          <p>※ 본 계산기는 참고용이며, 실제 낙찰률은 입찰 조건에 따라 달라질 수 있습니다.</p>
        </div>
      )}
    </div>
  );
}
