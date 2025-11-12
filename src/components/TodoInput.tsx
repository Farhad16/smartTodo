import React, { useEffect, useRef, useState } from "react";
type Props = {
  onAdd: (title: string, description?: string) => void;
  onCancel?: () => void;
};

export default function TodoInput({ onAdd, onCancel }: Props) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function reset() {
    setTitle("");
    setDesc("");
  }

  function handleAdd() {
    if (!title.trim()) return;
    onAdd(title, desc);
    reset();
  }

  // keyboard shortcuts: Enter to add, Esc to cancel
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
    if (e.key === "Escape") {
      onCancel?.();
      reset();
    }
  }

  return (
    <div className="w-full">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Add a task — e.g. Buy groceries"
          className="flex-1 px-4 py-2 rounded border border-gray-200 bg-white shadow-sm transition-all"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 rounded bg-blue-600 text-white transition-all"
        >
          Add
        </button>
      </div>
      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Optional description"
        className="mt-2 w-full px-3 py-2 rounded border border-gray-100 bg-white resize-none"
        rows={2}
      />
    </div>
  );
}
