import { useMemo } from "react";
import { CalendarDays, PiggyBank, Receipt, Trophy } from "lucide-react";
import type { Expense } from "@/types/expense";
import { formatCurrency, isSameMonth } from "@/lib/format";
import { CATEGORY_META } from "@/lib/categories";

interface SummaryCardsProps {
  expenses: Expense[];
}

interface CardDef {
  label: string;
  value: string;
  sub: string;
  icon: React.ElementType;
  accent: string;
}

export function SummaryCards({ expenses }: SummaryCardsProps) {
  const stats = useMemo(() => {
    const now = new Date();
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const monthExpenses = expenses.filter((e) => isSameMonth(e.date, now));
    const monthTotal = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

    const byCategory = new Map<string, number>();
    for (const e of expenses) {
      byCategory.set(e.category, (byCategory.get(e.category) ?? 0) + e.amount);
    }
    let topCategory: string | null = null;
    let topAmount = 0;
    for (const [cat, amt] of byCategory) {
      if (amt > topAmount) {
        topCategory = cat;
        topAmount = amt;
      }
    }

    const avg = expenses.length > 0 ? total / expenses.length : 0;

    return {
      total,
      monthTotal,
      monthCount: monthExpenses.length,
      topCategory,
      topAmount,
      count: expenses.length,
      avg,
    };
  }, [expenses]);

  const cards: CardDef[] = [
    {
      label: "Total Spending",
      value: formatCurrency(stats.total),
      sub: `${stats.count} transaction${stats.count === 1 ? "" : "s"}`,
      icon: PiggyBank,
      accent: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "This Month",
      value: formatCurrency(stats.monthTotal),
      sub: `${stats.monthCount} transaction${stats.monthCount === 1 ? "" : "s"}`,
      icon: CalendarDays,
      accent: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Top Category",
      value: stats.topCategory ?? "—",
      sub: stats.topCategory ? formatCurrency(stats.topAmount) : "No data yet",
      icon: Trophy,
      accent: "bg-amber-50 text-amber-600",
    },
    {
      label: "Avg per Transaction",
      value: formatCurrency(stats.avg),
      sub: "Across all expenses",
      icon: Receipt,
      accent: "bg-sky-50 text-sky-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const dotClass =
          card.label === "Top Category" && stats.topCategory
            ? CATEGORY_META[stats.topCategory as keyof typeof CATEGORY_META]?.dotClass
            : null;
        return (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.accent}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 flex items-center gap-2 text-2xl font-semibold tracking-tight text-slate-900">
              {dotClass && <span className={`h-2.5 w-2.5 rounded-full ${dotClass}`} />}
              {card.value}
            </p>
            <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
          </div>
        );
      })}
    </div>
  );
}
