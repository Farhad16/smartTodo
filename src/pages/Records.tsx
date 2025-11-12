// src/pages/Records.tsx

import React, { useMemo, useState } from "react";
import TodoList from "../components/TodoList";
import { useTodos } from "../hooks/useTodos";
import type { RecordsFilter, RecordsFilterType } from "../types";
import { filterTodosByRecords, formatDate } from "../utils/dateHelpers";

const filterTypes: RecordsFilterType[] = ["Day", "Week", "Month", "Year"];
const TODAY_DATE = formatDate(new Date());

const Records: React.FC = () => {
  const { todos, toggleTodo, deleteTodo, editTodo } = useTodos();
  const [filter, setFilter] = useState<RecordsFilter>({
    type: "Day",
    date: TODAY_DATE,
  });
  const [dateInput, setDateInput] = useState(TODAY_DATE); // Controlled date input for 'Day' filter

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setDateInput(newDate);
    setFilter((prev) => ({ ...prev, date: newDate }));
  };

  const handleFilterTypeChange = (type: RecordsFilterType) => {
    // Reset date to today or a relevant default when changing type
    setFilter({ type, date: TODAY_DATE });
    setDateInput(TODAY_DATE);
  };

  const recordsTodos = useMemo(() => {
    // Only sort by date (oldest first)
    const sortedTodos = [...todos].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    return filterTodosByRecords(sortedTodos, filter);
  }, [todos, filter]);

  const getDateLabel = () => {
    const d = new Date(filter.date);
    switch (filter.type) {
      case "Day":
        return d.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      case "Week":
        // Simplification: just show the reference date
        return `Week of ${d.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })}`;
      case "Month":
        return d.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        });
      case "Year":
        return d.getFullYear();
      default:
        return "";
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">
        📊 Task Records
      </h1>

      <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-lg mb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3 border-b pb-2">
          Filter Tasks
        </h2>

        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 items-center mb-4">
          {/* Filter Type Buttons */}
          <div className="flex space-x-2 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg shadow-inner w-full sm:w-auto">
            {filterTypes.map((type) => (
              <button
                key={type}
                onClick={() => handleFilterTypeChange(type)}
                className={`
                  px-3 py-1 rounded-md transition-colors font-medium flex-1 sm:flex-none
                  ${
                    filter.type === type
                      ? "bg-white text-blue-600 dark:bg-gray-800 dark:text-blue-400 shadow-sm"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }
                `}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Date Input (Only relevant for Day/Week reference) */}
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <label className="text-gray-600 dark:text-gray-400 text-sm whitespace-nowrap">
              Reference Date:
            </label>
            <input
              type="date"
              value={dateInput}
              onChange={handleDateChange}
              className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 w-full"
            />
          </div>
        </div>

        <p className="mt-4 text-lg font-medium text-gray-700 dark:text-gray-200">
          Showing tasks for: **{getDateLabel()}**
        </p>
      </div>

      {/* --- Task List for Records --- */}
      <TodoList
        todos={recordsTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  );
};

export default Records;
