// src/components/TodoList.tsx

import React from "react";
import type { Todo } from "../types";
import TodoItem from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, update: Partial<Omit<Todo, "id" | "createdAt">>) => void;
  title?: string;
}

const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggle,
  onDelete,
  onEdit,
  title,
}) => {
  if (todos.length === 0) {
    return (
      <div className="text-center p-6 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400">
        🎉 All caught up! No tasks found. 🎉
      </div>
    );
  }

  return (
    <div className="mt-4">
      {title && (
        <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-100">
          {title}
        </h3>
      )}
      <div className="space-y-2">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
