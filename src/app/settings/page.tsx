import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  defaultPageSize,
  getPageSize,
  pageSizeCookie,
  pageSizes,
  parsePageSize,
} from "../lib/bid-settings";
import SectionPage from "../section-page";

export const instant = false;

async function saveSettings(formData: FormData) {
  "use server";

  const pageSize = parsePageSize(formData.get("pageSize"));
  if (!pageSize) redirect("/settings?status=invalid");

  const cookieStore = await cookies();
  cookieStore.set(pageSizeCookie, String(pageSize), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    secure: process.env.NODE_ENV === "production",
  });
  redirect("/settings?status=saved");
}

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const [pageSize, { status }] = await Promise.all([getPageSize(), searchParams]);

  return (
    <SectionPage
      title="환경 설정"
      description="공고 목록의 표시 방식을 설정합니다. 설정은 현재 브라우저에 저장됩니다."
    >
      <form action={saveSettings} className="max-w-xl space-y-5 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <label htmlFor="page-size" className="block font-medium">
          한 페이지에 표시할 공고 수
        </label>
        <select
          id="page-size"
          name="pageSize"
          defaultValue={pageSize}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
        >
          {pageSizes.map((size) => (
            <option key={size} value={size}>
              {size}건{size === defaultPageSize ? " (기본값)" : ""}
            </option>
          ))}
        </select>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-500">
            저장
          </button>
          <Link href="/bids" className="text-sm text-blue-400 hover:text-blue-300">
            공고 목록 보기 →
          </Link>
        </div>
        {status === "saved" && <p role="status" className="text-sm text-green-400">설정을 저장했습니다.</p>}
        {status === "invalid" && <p role="alert" className="text-sm text-red-400">표시할 공고 수를 다시 선택해 주세요.</p>}
      </form>
    </SectionPage>
  );
}
