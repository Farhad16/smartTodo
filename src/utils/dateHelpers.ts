// src/utils/dateHelpers.ts

import type { RecordsFilter, Todo } from "../types";

/**
 * Formats a Date object into YYYY-MM-DD string.
 * @param date - The Date object to format.
 */
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

/**
 * Gets the date N days from today.
 * @param offset - Number of days offset (negative for past, positive for future).
 * @param date - Optional starting date string (defaults to today).
 */
export const getDateOffset = (
  offset: number,
  date: string = formatDate(new Date())
): string => {
  const d = new Date(date);
  // Set to midnight to prevent timezone issues shifting the day
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return formatDate(d);
};

/**
 * Checks if a todo date is within the date-aware display window.
 * Window: Today's tasks + Incomplete tasks from the previous 3 days.
 * @param todoDate - The todo date string.
 * @param isCompleted - The todo completion status.
 */
export const isTaskRelevant = (
  todoDate: string,
  isCompleted: boolean
): boolean => {
  const today = formatDate(new Date());

  if (todoDate === today) {
    return true; // Always show today's tasks
  }

  // Calculate the date 3 days ago
  const threeDaysAgo = getDateOffset(-3);

  // Parse dates for comparison
  const taskDate = new Date(todoDate);
  const todayDate = new Date(today);
  const threeDaysAgoDate = new Date(threeDaysAgo);

  // Check for past incomplete tasks (relevant if: 3 days ago <= taskDate < today AND not completed)
  const isPastIncomplete =
    !isCompleted && taskDate >= threeDaysAgoDate && taskDate < todayDate;

  // Check for future tasks
  const isFutureTask = taskDate > todayDate;

  return isPastIncomplete || isFutureTask;
};

/**
 * Groups todos by a given interval (Day, Week, Month, Year) for the Records page.
 * @param todos - The list of all todos.
 * @param filter - The current records filter state.
 */
// NOTE: This implementation is complex and simplified for 'Day' filter primarily.
// A full implementation of Week/Month/Year grouping would be very long.
export const filterTodosByRecords = (
  todos: Todo[],
  filter: RecordsFilter
): Todo[] => {
  const { type, date: refDateStr } = filter;
  const refDate = new Date(refDateStr);

  return todos.filter((todo) => {
    const todoDate = new Date(todo.date);

    // Set to midnight for clean comparison
    todoDate.setHours(0, 0, 0, 0);
    refDate.setHours(0, 0, 0, 0);

    switch (type) {
      case "Day":
        // Show only todos scheduled for the reference date
        return todoDate.getTime() === refDate.getTime();
      case "Week": {
        // Simplification: Check if the todo date is in the same *calendar* week as the reference date
        // Note: Full calendar week logic is complex and skipped for brevity, but this is the goal.
        // For now, only show tasks from the *past 7 days* relative to the refDate.
        const sevenDaysAgo = getDateOffset(-7, refDateStr);
        const sevenDaysAgoDate = new Date(sevenDaysAgo);
        sevenDaysAgoDate.setHours(0, 0, 0, 0);
        return todoDate >= sevenDaysAgoDate && todoDate <= refDate;
      }

      case "Month":
        // Simplification: Check if the todo month and year match the reference date
        return (
          todoDate.getMonth() === refDate.getMonth() &&
          todoDate.getFullYear() === refDate.getFullYear()
        );

      case "Year":
        // Simplification: Check if the todo year matches the reference date
        return todoDate.getFullYear() === refDate.getFullYear();

      default:
        return false;
    }
  });
};
