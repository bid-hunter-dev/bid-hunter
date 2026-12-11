import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "../lib/supabase-server";
import SectionPage from "../section-page";
import { AlertKeywords } from "./alert-keywords";

export const metadata = { title: "관심 키워드 알림" };
export const instant = false;

export default async function AlertsPage() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <SectionPage
      title="관심 키워드 알림"
      description="관심 키워드를 등록하면 새 공고가 올라올 때 대시보드에서 확인할 수 있습니다."
    >
      <AlertKeywords userId={user.id} />
    </SectionPage>
  );
}
