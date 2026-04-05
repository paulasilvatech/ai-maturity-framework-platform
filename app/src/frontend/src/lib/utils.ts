import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type MaturityLevel = "L0" | "L1" | "L2" | "L3" | "L4";

export const MATURITY_COLORS: Record<MaturityLevel, string> = {
  L0: "bg-gray-100 text-gray-600 border-gray-200",
  L1: "bg-blue-50 text-blue-600 border-blue-100",
  L2: "bg-indigo-50 text-indigo-600 border-indigo-100",
  L3: "bg-purple-50 text-purple-600 border-purple-100",
  L4: "bg-emerald-50 text-emerald-600 border-emerald-100",
};
