import { AppSidebar } from "../components/app-sidebar";

export default function DashboardLoading() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AppSidebar />
      <div className="md:ml-64">
        <section className="p-4 sm:p-6 lg:p-10">
          <div className="mb-10">
            <div className="h-4 w-40 animate-pulse rounded bg-slate-800" />
            <div className="mt-4 h-8 w-72 animate-pulse rounded bg-slate-800" />
            <div className="mt-3 h-4 w-96 animate-pulse rounded bg-slate-800" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                <div className="h-4 w-24 animate-pulse rounded bg-slate-800" />
                <div className="mt-4 h-8 w-16 animate-pulse rounded bg-slate-800" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
