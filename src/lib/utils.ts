import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import dayjs from "dayjs";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "NPR",
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(days: number) {
  if (days % 365 === 0) return `${days / 365} year${days / 365 > 1 ? "s" : ""}`;
  if (days % 30 === 0) return `${days / 30} month${days / 30 > 1 ? "s" : ""}`;
  if (days % 7 === 0) return `${days / 7} week${days / 7 > 1 ? "s" : ""}`;
  return `${days} day${days > 1 ? "s" : ""}`;
}
export const getInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export const dateDiff = (startDate: string | Date, endDate: string | Date, unit: dayjs.OpUnitType = "day"): number => {
  return dayjs(endDate).diff(dayjs(startDate), unit);
};

export const daysUntil = (endDate: string | Date) => {
  return dayjs(endDate).diff(dayjs(), "day");
};

export const getRemainingDays = (startDate?: string | Date, endDate?: string | Date): number | null => {
  if (!startDate || !endDate) return null;

  const today = dayjs();
  const start = dayjs(startDate);
  const end = dayjs(endDate);

  // choose comparison base date
  const baseDate = today.isAfter(start) || today.isSame(start, "day") ? today : start;

  return end.diff(baseDate, "day");
};
