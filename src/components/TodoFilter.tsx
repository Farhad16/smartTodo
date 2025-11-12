// src/components/TodoFilter.tsx

import React from "react";
import type { TodoFilterStatus } from "../types";

interface TodoFilterProps {
  filterStatus: TodoFilterStatus;
  setFilterStatus: (status: TodoFilterStatus) => void;
  activeTaskCount: number;
  onClearCompleted: () => void;
}

const filterOptions: TodoFilterStatus[] = ["All", "Active", "Completed"];

const TodoFilter: React.FC<TodoFilterProps> = ({
  filterStatus,
  setFilterStatus,
  activeTaskCount,
  onClearCompleted,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center p-3 mt-4 border-t border-gray-200 dark:border-gray-700 text-sm">
      <div className="text-gray-600 dark:text-gray-400 mb-2 sm:mb-0">
        **{activeTaskCount}** active task{activeTaskCount !== 1 ? "s" : ""} left
      </div>

      <div className="flex space-x-2 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg shadow-inner">
        {filterOptions.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`
              px-3 py-1 rounded-md transition-colors font-medium
              ${
                filterStatus === status
                  ? "bg-white text-blue-600 dark:bg-gray-800 dark:text-blue-400 shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
              }
            `}
          >
            {status}
          </button>
        ))}
      </div>

      <button
        onClick={onClearCompleted}
        className="text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors mt-2 sm:mt-0"
      >
        Clear Completed
      </button>
    </div>
  );
};

export default TodoFilter;
