"use client";

import { Search, X } from "lucide-react";
import { CATEGORIES } from "@/types/expense";
import type { ExpenseFilters } from "@/types/expense";

interface FiltersProps {
  filters: ExpenseFilters;
  onChange: (filters: ExpenseFilters) => void;
  resultCount: number;
}

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100";

export function Filters({ filters, onChange, resultCount }: FiltersProps) {
  const isFiltered =
    filters.search || filters.category !== "All" || filters.startDate || filters.endDate;

  function update<K extends keyof ExpenseFilters>(key: K, value: ExpenseFilters[K]) {
    onChange({ ...filters, [key]: value });
  }

  function clearAll() {
    onChange({ search: "", category: "All", startDate: "", endDate: "" });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="relative lg:col-span-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            placeholder="Search descriptions…"
            className={`${inputClass} pl-9`}
          />
        </div>

        <select
          value={filters.category}
          onChange={(e) => update("category", e.target.value as ExpenseFilters["category"])}
          className={`${inputClass} lg:col-span-2`}
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => update("startDate", e.target.value)}
          className={`${inputClass} lg:col-span-2`}
          aria-label="Start date"
        />
        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => update("endDate", e.target.value)}
          className={`${inputClass} lg:col-span-2`}
          aria-label="End date"
        />

        <div className="flex items-center justify-between gap-2 lg:col-span-2">
          <span className="text-xs text-slate-500">
            {resultCount} result{resultCount === 1 ? "" : "s"}
          </span>
          {isFiltered && (
            <button
              onClick={clearAll}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
