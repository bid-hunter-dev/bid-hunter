import Link from "next/link";
import { connection } from "next/server";
import { opportunityScoreThreshold } from "../lib/bid-opportunities";
import { getIndustryCounts } from "../lib/bid-industries";
import SectionPage from "../section-page";

export const instant = false;

export default async function IndustriesPage() {
  await connection();
  const groups = await getIndustryCounts(new Date());
  const industries = [...groups].sort(([left, a], [right, b]) =>
    b.promising - a.promising || b.analyzed - a.analyzed ||
    (left ?? "미분류").localeCompare(right ?? "미분류", "ko-KR")
  );

  return (
    <SectionPage
      title="업종별 분석"
      description={`AI 분석을 마친 공고의 사업 분류별 현황입니다. 유망 공고는 마감 전이고 사업기회 점수가 ${opportunityScoreThreshold}점 이상입니다.`}
    >
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800 text-slate-300">
            <tr>
              <th scope="col" className="p-4">사업 분류</th>
              <th scope="col" className="p-4 text-right">분석 완료</th>
              <th scope="col" className="p-4 text-right">마감 전</th>
              <th scope="col" className="p-4 text-right">유망 공고</th>
            </tr>
          </thead>
          <tbody>
            {industries.map(([category, group]) => (
              <tr key={category === null ? "unclassified" : `category:${category}`} className="border-t border-slate-800">
                <th scope="row" className="p-4 font-medium">
                  {category === null ? "미분류" : (
                    <Link
                      href={{ pathname: "/bids", query: { category } }}
                      className="text-blue-400 hover:underline"
                    >
                      {category}
                    </Link>
                  )}
                </th>
                <td className="p-4 text-right">{group.analyzed.toLocaleString("ko-KR")}</td>
                <td className="p-4 text-right">{group.open.toLocaleString("ko-KR")}</td>
                <td className="p-4 text-right text-green-400">{group.promising.toLocaleString("ko-KR")}</td>
              </tr>
            ))}
            {!industries.length && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-slate-400">
                  분석을 완료한 공고가 아직 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </SectionPage>
  );
}
