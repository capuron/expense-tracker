"use client";

import type { Expense } from "@/types/expense";
import { ExpenseRow } from "@/components/ExpenseRow";
import { EmptyState } from "@/components/EmptyState";
import { formatCurrency } from "@/lib/format";

interface ExpenseListProps {
  expenses: Expense[];
  totalCount: number;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
  onAdd: () => void;
}

export function ExpenseList({
  expenses,
  totalCount,
  onEdit,
  onDelete,
  onAdd,
}: ExpenseListProps) {
  if (totalCount === 0) {
    return <EmptyState variant="no-data" onAction={onAdd} />;
  }

  if (expenses.length === 0) {
    return <EmptyState variant="no-results" />;
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-5">
        <h2 className="text-sm font-semibold text-slate-700">Expenses</h2>
        <p className="text-sm text-slate-500">
          Showing total <span className="font-semibold text-slate-800">{formatCurrency(total)}</span>
        </p>
      </div>
      <ul className="divide-y divide-slate-100">
        {expenses.map((expense) => (
          <ExpenseRow
            key={expense.id}
            expense={expense}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}
