import { getBidAttachments } from "../../lib/bid-sources";

export async function OfficialSources({
  id,
  order,
  officialHref,
}: {
  id: string;
  order: string | null;
  officialHref: string | null;
}) {
  const result = await getBidAttachments(id, order);
  const files = result.files.filter(({ href }) => href !== officialHref);

  return (
    <section id="official-sources" className="mt-6 scroll-mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold">나라장터 원문 근거</h2>
      <p className="mt-3 text-sm text-slate-300">
        입찰 참가 자격, 제한 조건, 제출 서류는 공고문과 첨부 문서에서 확인하세요.
      </p>
      {officialHref && (
        <a href={officialHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-blue-400 hover:underline">
          나라장터 공고 상세 및 첨부 목록 ↗
        </a>
      )}
      {files.length ? (
        <ul aria-label="해당 공고 차수의 첨부 문서" className="mt-4 list-disc space-y-2 pl-5 text-sm">
          {files.map(({ label, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="break-words text-blue-400 hover:underline">
                {label} ↗
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-400">
          {result.state === "unconfigured"
            ? "첨부파일 직접 조회가 설정되기 전에는 나라장터에서 첨부 목록을 확인할 수 있습니다."
            : result.state === "unavailable"
              ? "첨부파일을 불러오지 못했습니다. 나라장터에서 첨부 목록을 확인하세요."
              : "이 공고 차수에 연결된 첨부파일이 조회되지 않았습니다."}
        </p>
      )}
    </section>
  );
}
