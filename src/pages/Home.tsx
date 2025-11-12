// src/pages/Home.tsx

import React, { useState } from "react";
import TodoFilter from "../components/TodoFilter";
import TodoList from "../components/TodoList";
import { useTodos } from "../hooks/useTodos";
import { formatDate } from "../utils/dateHelpers";

const Home: React.FC = () => {
  const {
    filteredTodos,
    filterStatus,
    setFilterStatus,
    activeTaskCount,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompletedTodos,
  } = useTodos();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(formatDate(new Date()));

  // Keyboard shortcut: Enter to add new task
  const handleAddTodo = (e: React.FormEvent | React.KeyboardEvent) => {
    e.preventDefault();
    if (title.trim()) {
      addTodo(title.trim(), description.trim(), date);
      setTitle("");
      setDescription("");
      setDate(formatDate(new Date()));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      // Allow Shift+Enter for newline in textarea
      e.preventDefault();
      handleAddTodo(e);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">
        🗓️ Daily Planner
      </h1>

      {/* --- Add New Task Form --- */}
      <form
        onSubmit={handleAddTodo}
        className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-lg mb-6 border-2 border-blue-500 dark:border-blue-600"
      >
        <div className="flex items-center space-x-3 mb-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be done?"
            className="flex-grow text-lg p-2 border-b dark:bg-gray-800 dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
            min={formatDate(new Date())} // Optional: Prevent selecting past dates for new tasks
          />
        </div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional detailed description..."
          className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors text-sm"
          rows={2}
        />
        <button
          type="submit"
          className="mt-4 w-full py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-md disabled:bg-blue-300"
          disabled={!title.trim()}
        >
          Add Task
        </button>
      </form>

      {/* --- Todo List --- */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg">
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          title="Relevant Tasks"
        />

        {/* --- Filter and Action Bar --- */}
        <TodoFilter
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          activeTaskCount={activeTaskCount}
          onClearCompleted={clearCompletedTodos}
        />
      </div>
    </div>
  );
};

export default Home;
