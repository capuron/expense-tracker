"use client";

import { Pencil, Trash2 } from "lucide-react";
import type { Expense } from "@/types/expense";
import { CATEGORY_META } from "@/lib/categories";
import { formatCurrency, formatDateDisplay } from "@/lib/format";

interface ExpenseRowProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
}

export function ExpenseRow({ expense, onEdit, onDelete }: ExpenseRowProps) {
  const meta = CATEGORY_META[expense.category];
  const Icon = meta.icon;

  return (
    <li className="group flex items-center gap-4 px-4 py-3 transition hover:bg-slate-50 sm:px-5">
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${meta.badgeClass.replace(
          "ring-",
          "ring-1 ring-"
        )}`}
      >
        <Icon className="h-4 w-4" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-800">{expense.description}</p>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
          <span>{formatDateDisplay(expense.date)}</span>
          <span aria-hidden="true">·</span>
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${meta.badgeClass}`}
          >
            {expense.category}
          </span>
        </div>
      </div>

      <p className="shrink-0 text-sm font-semibold text-slate-900">
        {formatCurrency(expense.amount)}
      </p>

      <div className="flex shrink-0 items-center gap-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
        <button
          onClick={() => onEdit(expense)}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-200/70 hover:text-indigo-600"
          aria-label={`Edit ${expense.description}`}
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(expense)}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-200/70 hover:text-rose-600"
          aria-label={`Delete ${expense.description}`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}
