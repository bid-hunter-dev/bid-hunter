import Link from "next/link";
import type { ReactNode } from "react";
import { AppSidebar } from "./components/app-sidebar";
import { AppFooter } from "./components/app-footer";

export default function SectionPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AppSidebar />
      <div className="md:ml-64">
        <div className="p-4 sm:p-6 lg:p-10">
          <Link href="/dashboard" className="text-sm text-blue-400 hover:text-blue-300">
            ← 대시보드 돌아가기
          </Link>
          <header className="mb-8 mt-6">
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="mt-3 text-slate-400">{description}</p>
          </header>
          <div className="mx-auto max-w-5xl">
            {children}
          </div>
          <AppFooter />
        </div>
      </div>
    </main>
  );
}
