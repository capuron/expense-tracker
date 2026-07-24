"use client";

import { useMemo, useState } from "react";
import { useExpenses } from "@/hooks/useExpenses";
import { Header } from "@/components/Header";
import { SummaryCards } from "@/components/SummaryCards";
import { CategoryPieChart } from "@/components/CategoryPieChart";
import { MonthlyBarChart } from "@/components/MonthlyBarChart";
import { Filters } from "@/components/Filters";
import { ExpenseList } from "@/components/ExpenseList";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { LoadingState } from "@/components/LoadingState";
import { ToastContainer, type ToastData } from "@/components/Toast";
import { expensesToCsv, downloadCsv } from "@/lib/csv";
import type { Expense, ExpenseFilters, ExpenseInput } from "@/types/expense";

const DEFAULT_FILTERS: ExpenseFilters = {
  search: "",
  category: "All",
  startDate: "",
  endDate: "",
};

export default function Home() {
  const { expenses, isLoaded, addExpense, updateExpense, deleteExpense } =
    useExpenses();

  const [filters, setFilters] = useState<ExpenseFilters>(DEFAULT_FILTERS);
  const [formState, setFormState] = useState<{ open: boolean; editing: Expense | null }>({
    open: false,
    editing: null,
  });
  const [pendingDelete, setPendingDelete] = useState<Expense | null>(null);
  const [toasts, setToasts] = useState<ToastData[]>([]);

  function pushToast(message: string, type: ToastData["type"] = "success") {
    setToasts((prev) => [...prev, { id: Date.now() + Math.random(), message, type }]);
  }

  function dismissToast(id: number) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((e) => {
        if (filters.category !== "All" && e.category !== filters.category) return false;
        if (filters.startDate && e.date < filters.startDate) return false;
        if (filters.endDate && e.date > filters.endDate) return false;
        if (
          filters.search &&
          !e.description.toLowerCase().includes(filters.search.toLowerCase())
        )
          return false;
        return true;
      })
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.createdAt.localeCompare(a.createdAt)));
  }, [expenses, filters]);

  function openAddForm() {
    setFormState({ open: true, editing: null });
  }

  function openEditForm(expense: Expense) {
    setFormState({ open: true, editing: expense });
  }

  function closeForm() {
    setFormState({ open: false, editing: null });
  }

  function handleFormSubmit(input: ExpenseInput) {
    if (formState.editing) {
      updateExpense(formState.editing.id, input);
      pushToast("Expense updated.");
    } else {
      addExpense(input);
      pushToast("Expense added.");
    }
    closeForm();
  }

  function handleDeleteConfirm() {
    if (!pendingDelete) return;
    deleteExpense(pendingDelete.id);
    pushToast("Expense deleted.");
    setPendingDelete(null);
  }

  function handleExport() {
    if (filteredExpenses.length === 0) {
      pushToast("No expenses to export.", "error");
      return;
    }
    const csv = expensesToCsv(filteredExpenses);
    const date = new Date().toISOString().slice(0, 10);
    downloadCsv(csv, `expenses-${date}.csv`);
    pushToast(`Exported ${filteredExpenses.length} expense${filteredExpenses.length === 1 ? "" : "s"}.`);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        onAdd={openAddForm}
        onExport={handleExport}
        exportDisabled={isLoaded && filteredExpenses.length === 0}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {!isLoaded ? (
          <LoadingState />
        ) : (
          <>
            <SummaryCards expenses={expenses} />

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-sm font-semibold text-slate-700">
                  Spending by Category
                </h2>
                <CategoryPieChart expenses={expenses} />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-sm font-semibold text-slate-700">
                  Last 6 Months
                </h2>
                <MonthlyBarChart expenses={expenses} />
              </div>
            </div>

            <Filters
              filters={filters}
              onChange={setFilters}
              resultCount={filteredExpenses.length}
            />

            <ExpenseList
              expenses={filteredExpenses}
              totalCount={expenses.length}
              onEdit={openEditForm}
              onDelete={setPendingDelete}
              onAdd={openAddForm}
            />
          </>
        )}
      </main>

      {formState.open && (
        <ExpenseForm
          initial={formState.editing}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
        />
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete this expense?"
          message={`"${pendingDelete.description}" will be permanently removed. This can't be undone.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setPendingDelete(null)}
        />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
