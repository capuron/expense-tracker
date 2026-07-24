import { CATEGORIES, type Category } from "@/types/expense";
import { todayIso } from "@/lib/format";

export interface ExpenseFormValues {
  date: string;
  amount: string;
  category: Category | "";
  description: string;
}

export interface ExpenseFormErrors {
  date?: string;
  amount?: string;
  category?: string;
  description?: string;
}

export function validateExpenseForm(
  values: ExpenseFormValues
): ExpenseFormErrors {
  const errors: ExpenseFormErrors = {};

  if (!values.date) {
    errors.date = "Date is required.";
  } else if (Number.isNaN(new Date(values.date).getTime())) {
    errors.date = "Enter a valid date.";
  } else if (values.date > todayIso()) {
    errors.date = "Date can't be in the future.";
  }

  const amountNum = Number(values.amount);
  if (!values.amount.trim()) {
    errors.amount = "Amount is required.";
  } else if (Number.isNaN(amountNum)) {
    errors.amount = "Amount must be a number.";
  } else if (amountNum <= 0) {
    errors.amount = "Amount must be greater than 0.";
  } else if (amountNum > 1_000_000) {
    errors.amount = "Amount is too large.";
  }

  if (!values.category || !CATEGORIES.includes(values.category)) {
    errors.category = "Select a category.";
  }

  if (!values.description.trim()) {
    errors.description = "Description is required.";
  } else if (values.description.trim().length > 120) {
    errors.description = "Keep description under 120 characters.";
  }

  return errors;
}

export function hasErrors(errors: ExpenseFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
