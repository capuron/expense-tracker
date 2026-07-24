import {
  UtensilsCrossed,
  Car,
  Clapperboard,
  ShoppingBag,
  Receipt,
  CircleEllipsis,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "@/types/expense";

interface CategoryMeta {
  icon: LucideIcon;
  color: string; // hex, used for charts
  badgeClass: string; // tailwind classes for pills/badges
  dotClass: string; // tailwind bg class for small dots
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  Food: {
    icon: UtensilsCrossed,
    color: "#f97316",
    badgeClass: "bg-orange-50 text-orange-700 ring-orange-600/20",
    dotClass: "bg-orange-500",
  },
  Transportation: {
    icon: Car,
    color: "#3b82f6",
    badgeClass: "bg-blue-50 text-blue-700 ring-blue-600/20",
    dotClass: "bg-blue-500",
  },
  Entertainment: {
    icon: Clapperboard,
    color: "#a855f7",
    badgeClass: "bg-purple-50 text-purple-700 ring-purple-600/20",
    dotClass: "bg-purple-500",
  },
  Shopping: {
    icon: ShoppingBag,
    color: "#ec4899",
    badgeClass: "bg-pink-50 text-pink-700 ring-pink-600/20",
    dotClass: "bg-pink-500",
  },
  Bills: {
    icon: Receipt,
    color: "#14b8a6",
    badgeClass: "bg-teal-50 text-teal-700 ring-teal-600/20",
    dotClass: "bg-teal-500",
  },
  Other: {
    icon: CircleEllipsis,
    color: "#64748b",
    badgeClass: "bg-slate-100 text-slate-700 ring-slate-600/20",
    dotClass: "bg-slate-500",
  },
};
