// src/types.ts

export interface Todo {
  id: string;
  title: string;
  description?: string;
  date: string; // YYYY-MM-DD format
  completed: boolean;
  createdAt: string; // ISO 8601 format for accurate timestamp
}

export type TodoFilterStatus = "All" | "Active" | "Completed";
export type RecordsFilterType = "Day" | "Week" | "Month" | "Year";

export interface RecordsFilter {
  type: RecordsFilterType;
  date: string; // The reference date for filtering (e.g., first day of the week/month)
}
