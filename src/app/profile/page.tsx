import { redirect } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { createClient } from "../lib/supabase-server";
import SectionPage from "../section-page";
import { ProfileForm } from "./profile-form";

export const metadata = { title: "내 프로필" };
export const instant = false;

export default async function ProfilePage() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const provider =
    user.app_metadata.provider === "google"
      ? "Google"
      : user.app_metadata.provider === "kakao"
        ? "카카오"
        : "이메일";

  const avatarUrl =
    user.user_metadata.avatar_url ??
    user.user_metadata.picture ??
    null;

  return (
    <SectionPage title="내 프로필" description="계정 정보를 확인하고 수정합니다.">
      <div className="space-y-6">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex items-center gap-5">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt=""
                className="h-16 w-16 rounded-full border-2 border-slate-700"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-slate-700 bg-blue-600/20 text-2xl font-bold text-blue-400">
                {(user.user_metadata.full_name ?? user.email ?? "U")
                  .charAt(0)
                  .toUpperCase()}
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold text-white">
                {user.user_metadata.full_name ??
                  user.user_metadata.name ??
                  "이름 미설정"}
              </h2>
              <p className="mt-1 text-sm text-slate-400">{user.email ?? "이메일 없음"}</p>
              <p className="mt-1 text-xs text-slate-500">
                로그인 방식: {provider}
              </p>
            </div>
          </div>
        </div>

        <ProfileForm
          defaultName={
            user.user_metadata.full_name ??
            user.user_metadata.name ??
            ""
          }
        />

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-lg font-bold text-white">계정 정보</h3>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-400">가입일</dt>
              <dd>
                {new Date(user.created_at).toLocaleDateString("ko-KR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">마지막 로그인</dt>
              <dd>
                {user.last_sign_in_at
                  ? new Date(user.last_sign_in_at).toLocaleDateString("ko-KR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "정보 없음"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">이메일 인증</dt>
              <dd className={user.email_confirmed_at ? "text-green-400" : "text-yellow-400"}>
                {user.email_confirmed_at ? "완료" : "미완료"}
              </dd>
            </div>
          </dl>
        </div>

        {provider === "이메일" && (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-bold text-white">보안</h3>
            <p className="mt-2 text-sm text-slate-400">
              비밀번호를 변경하여 계정 보안을 강화하세요.
            </p>
            <Link
              href="/profile/password"
              className="mt-4 inline-block rounded-lg border border-slate-700 px-5 py-2 text-sm text-slate-300 hover:bg-slate-800"
            >
              비밀번호 변경
            </Link>
          </div>
        )}
      </div>
    </SectionPage>
  );
}
