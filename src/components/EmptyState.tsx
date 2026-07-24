import { Inbox, SearchX } from "lucide-react";

export function EmptyState({
  variant = "no-data",
  onAction,
}: {
  variant?: "no-data" | "no-results";
  onAction?: () => void;
}) {
  const isNoResults = variant === "no-results";
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-16 text-center">
      {isNoResults ? (
        <SearchX className="h-10 w-10 text-slate-300" />
      ) : (
        <Inbox className="h-10 w-10 text-slate-300" />
      )}
      <h3 className="mt-4 text-sm font-semibold text-slate-700">
        {isNoResults ? "No matching expenses" : "No expenses yet"}
      </h3>
      <p className="mt-1 max-w-xs text-sm text-slate-500">
        {isNoResults
          ? "Try adjusting your filters or search term."
          : "Add your first expense to start tracking your spending."}
      </p>
      {!isNoResults && onAction && (
        <button
          onClick={onAction}
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          Add an expense
        </button>
      )}
    </div>
  );
}
