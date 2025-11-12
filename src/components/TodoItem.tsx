// src/components/TodoItem.tsx

import React, { useCallback, useState } from "react";
import type { Todo } from "../types";
import ConfirmDialog from "./ConfirmDialog";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, update: Partial<Omit<Todo, "id" | "createdAt">>) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
  onEdit,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);
  const [newDescription, setNewDescription] = useState(todo.description || "");
  const [newDate, setNewDate] = useState(todo.date);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleSave = () => {
    if (newTitle.trim()) {
      onEdit(todo.id, {
        title: newTitle.trim(),
        description: newDescription.trim() || undefined,
        date: newDate,
      });
      setIsEditing(false);
    }
  };

  const handleCancelEdit = useCallback(() => {
    setNewTitle(todo.title);
    setNewDescription(todo.description || "");
    setNewDate(todo.date);
    setIsEditing(false);
  }, [todo.title, todo.description, todo.date]);

  // Keyboard shortcut: Esc to cancel editing
  React.useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (isEditing && event.key === "Escape") {
        handleCancelEdit();
      }
    };
    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [isEditing, handleCancelEdit]); // Only active when isEditing is true

  const today = new Date().toISOString().split("T")[0];
  const isPast = new Date(todo.date) < new Date(today);
  const isFuture = new Date(todo.date) > new Date(today);

  const dateLabel = new Date(todo.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Tailwind classes for visual cues
  const getBorderColor = () => {
    if (todo.completed) return "border-green-400/50";
    if (isPast) return "border-red-400/50";
    if (isFuture) return "border-blue-400/50";
    return "border-gray-200 dark:border-gray-700";
  };

  if (isEditing) {
    return (
      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg shadow-md mb-2 border-l-4 border-blue-500">
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="w-full text-lg font-semibold mb-2 p-1 border-b dark:bg-gray-700 dark:text-white focus:outline-none focus:border-blue-500"
          placeholder="Task Title"
          autoFocus
        />
        <textarea
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          className="w-full text-sm text-gray-600 dark:text-gray-300 mb-3 p-1 border dark:bg-gray-800 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="Optional Description"
          rows={2}
        />
        <div className="flex items-center justify-between">
          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="p-1 border rounded text-sm dark:bg-gray-800 dark:text-gray-300"
          />
          <div className="flex space-x-2">
            <button
              onClick={handleCancelEdit}
              className="text-sm px-3 py-1 border rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="text-sm px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className={`flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md mb-2 transition-all border-l-4 ${getBorderColor()}`}
      >
        <div className="flex items-start">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className={`w-5 h-5 mt-1 mr-4 rounded transition-colors cursor-pointer 
              ${
                todo.completed
                  ? "text-green-500 border-green-500 focus:ring-green-500"
                  : "text-blue-500 border-gray-300 focus:ring-blue-500 dark:border-gray-600"
              }
            `}
          />
          <div className="flex flex-col">
            <span
              className={`text-lg font-medium transition-all ${
                todo.completed
                  ? "line-through text-gray-400 dark:text-gray-500"
                  : "text-gray-800 dark:text-gray-100"
              }`}
            >
              {todo.title}
            </span>
            {todo.description && (
              <span
                className={`text-sm mt-1 text-gray-500 dark:text-gray-400 ${
                  todo.completed ? "line-through" : ""
                }`}
              >
                {todo.description}
              </span>
            )}
            <span
              className={`text-xs mt-1 font-mono ${
                isPast && !todo.completed
                  ? "text-red-500 dark:text-red-400 font-semibold"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              {todo.date === today ? "Today" : dateLabel}
              {isPast && !todo.completed && " (Overdue)"}
              {isFuture && " (Scheduled)"}
            </span>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setIsEditing(true)}
            title="Edit Task"
            className="text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-7-9l4 4m-4-4l-9 9m9-9l9 9"
              />
            </svg>
          </button>
          <button
            onClick={() => setIsConfirmOpen(true)}
            title="Delete Task"
            className="text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          onDelete(todo.id);
          setIsConfirmOpen(false);
        }}
        title="Confirm Deletion"
        message={`Are you sure you want to delete the task: "${todo.title}"? This action cannot be undone.`}
        confirmText="Delete"
      />
    </>
  );
};

export default TodoItem;
