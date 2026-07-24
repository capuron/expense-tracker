export function LoadingState() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl border border-slate-200 bg-slate-100" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="h-72 rounded-2xl border border-slate-200 bg-slate-100" />
        <div className="h-72 rounded-2xl border border-slate-200 bg-slate-100" />
      </div>
      <div className="h-16 rounded-2xl border border-slate-200 bg-slate-100" />
      <div className="h-64 rounded-2xl border border-slate-200 bg-slate-100" />
    </div>
  );
}
