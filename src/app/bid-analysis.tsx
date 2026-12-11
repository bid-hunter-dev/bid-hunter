function AnalysisItems({ value, empty }: { value: unknown; empty: string }) {
  const items = Array.isArray(value) ? value : [value];
  const details = items.flatMap((item) => {
    if (typeof item === "string") return item.trim() ? [item] : [];
    return item == null ? [] : [JSON.stringify(item)];
  });

  if (!details.length) return <p className="mt-2 text-sm text-slate-300">{empty}</p>;

  return (
    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-300">
      {details.map((detail, index) => (
        <li className="whitespace-pre-wrap break-words" key={index}>{detail}</li>
      ))}
    </ul>
  );
}

export function BidAnalysis({
  recommendation,
  risks,
  qualifications,
  sourceAnchor,
}: {
  recommendation: string | null;
  risks: unknown;
  qualifications: unknown;
  sourceAnchor?: string;
}) {
  return (
    <div className="mt-4 space-y-4">
      <section className="rounded-lg bg-slate-900 p-4" aria-label="AI 추천 이유">
        <p className="font-bold text-blue-400">AI 추천 이유</p>
        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-300">
          {recommendation?.trim() || "등록된 추천 이유가 없습니다."}
        </p>
        {sourceAnchor && (
          <a href={sourceAnchor} className="mt-3 inline-block text-sm text-blue-400 hover:underline">
            추천 이유를 공고문과 대조하기 ↓
          </a>
        )}
      </section>
      <section className="rounded-lg border border-yellow-900 bg-yellow-950/30 p-4" aria-label="위험 요소">
        <p className="font-bold text-yellow-400">위험 요소</p>
        <AnalysisItems value={risks} empty="등록된 위험 요소가 없습니다." />
        {sourceAnchor && (
          <a href={sourceAnchor} className="mt-3 inline-block text-sm text-blue-400 hover:underline">
            공고문에서 위험 요소 확인 ↓
          </a>
        )}
      </section>
      <section className="rounded-lg border border-green-900 bg-green-950/30 p-4" aria-label="필요 자격 요건">
        <p className="font-bold text-green-400">필요 자격 요건</p>
        <AnalysisItems value={qualifications} empty="등록된 자격 요건이 없습니다." />
        {sourceAnchor && (
          <a href={sourceAnchor} className="mt-3 inline-block text-sm text-blue-400 hover:underline">
            공고문에서 참가 자격 확인 ↓
          </a>
        )}
      </section>
    </div>
  );
}
