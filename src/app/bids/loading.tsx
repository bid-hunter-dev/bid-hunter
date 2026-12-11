import { AppSidebar } from "../components/app-sidebar";

export default function BidsLoading() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <AppSidebar />
      <div className="md:ml-64">
        <div className="p-4 sm:p-6 lg:p-10">
          <div className="h-4 w-40 animate-pulse rounded bg-slate-800" />
          <div className="mb-6 mt-6">
            <div className="h-8 w-48 animate-pulse rounded bg-slate-800" />
          </div>
          <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
            <div className="space-y-4">
              <div className="h-10 w-full animate-pulse rounded bg-slate-800" />
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-10 animate-pulse rounded bg-slate-800" />
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <div className="h-5 w-3/4 animate-pulse rounded bg-slate-800" />
                <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-slate-800" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
