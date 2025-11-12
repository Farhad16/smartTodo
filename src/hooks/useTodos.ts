// src/hooks/useTodos.ts

import { useCallback, useMemo, useState } from "react";
import type { Todo, TodoFilterStatus } from "../types";
import { formatDate, isTaskRelevant } from "../utils/dateHelpers";
import { useLocalStorage } from "./useLocalStorage";

// Initial dummy data for first load
const INITIAL_TODOS: Todo[] = [];

export const useTodos = () => {
  // State for all tasks, persisted via localStorage
  const [todos, setTodos] = useLocalStorage<Todo[]>(
    "todos-ts-vite",
    INITIAL_TODOS
  );
  // State for the status filter (All, Active, Completed)
  const [filterStatus, setFilterStatus] = useState<TodoFilterStatus>("Active");
  // State for dark mode
  const [isDarkMode, setIsDarkMode] = useLocalStorage<boolean>(
    "dark-mode",
    false
  );

  // --- CRUD Operations ---

  const addTodo = useCallback(
    (
      title: string,
      description?: string,
      date: string = formatDate(new Date())
    ) => {
      const newTodo: Todo = {
        id: Date.now().toString(), // Simple unique ID
        title,
        description,
        date,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTodos((prev) => [...prev, newTodo]);
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    },
    [setTodos]
  );

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    },
    [setTodos]
  );

  const editTodo = useCallback(
    (id: string, updatedTodo: Partial<Omit<Todo, "id" | "createdAt">>) => {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, ...updatedTodo } : todo
        )
      );
    },
    [setTodos]
  );

  // --- Filtering and Utilities ---

  const clearCompletedTodos = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, [setTodos]);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, [setIsDarkMode]);

  // 1. Date-Aware Filtering (Home Page Display Logic)
  const dateAwareTodos = useMemo(() => {
    // 9. Date-aware To-Do List display logic
    return (
      todos
        .filter((todo) => isTaskRelevant(todo.date, todo.completed))
        // Sort by date (oldest first) then by completed status (incomplete first)
        .sort((a, b) => {
          const dateA = new Date(a.date).getTime();
          const dateB = new Date(b.date).getTime();
          if (dateA !== dateB) {
            return dateA - dateB;
          }
          // Then sort incomplete (false = 0) before complete (true = 1)
          return a.completed === b.completed ? 0 : a.completed ? 1 : -1;
        })
    );
  }, [todos]);

  // 2. Status Filtering (Applied to Date-Aware List)
  const filteredTodos = useMemo(() => {
    return dateAwareTodos.filter((todo) => {
      switch (filterStatus) {
        case "Active":
          return !todo.completed;
        case "Completed":
          return todo.completed;
        case "All":
        default:
          return true;
      }
    });
  }, [dateAwareTodos, filterStatus]);

  // 3. Active Task Count
  const activeTaskCount = useMemo(() => {
    return todos.filter((todo) => !todo.completed).length;
  }, [todos]);

  return {
    // State & Setters
    todos,
    filterStatus,
    setFilterStatus,
    isDarkMode,
    toggleDarkMode,

    // Derived Data
    filteredTodos,
    activeTaskCount,

    // Actions
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompletedTodos,
  };
};
