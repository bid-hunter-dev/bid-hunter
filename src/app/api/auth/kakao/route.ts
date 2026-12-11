import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const rawRedirect = request.nextUrl.searchParams.get("redirect_to") ?? "/dashboard";
  const redirectTo = rawRedirect.startsWith("/") && !rawRedirect.startsWith("//") ? rawRedirect : "/dashboard";
  const origin = request.nextUrl.origin;

  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        },
      },
    },
  );

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "kakao",
    options: {
      redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
      skipBrowserRedirect: true,
    },
  });

  if (error || !data?.url) {
    return NextResponse.redirect(new URL("/login?error=kakao_failed", request.url));
  }

  const res = await fetch(data.url, { redirect: "manual" });
  const kakaoUrl = res.headers.get("location");

  if (!kakaoUrl) {
    return NextResponse.redirect(data.url);
  }

  const url = new URL(kakaoUrl);
  url.searchParams.set("scope", "profile_nickname profile_image");

  const response = NextResponse.redirect(url.toString());

  const setCookieHeaders = res.headers.getSetCookie();
  for (const cookie of setCookieHeaders) {
    response.headers.append("set-cookie", cookie);
  }

  return response;
}
