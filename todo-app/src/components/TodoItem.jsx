import React, { useState } from "react";

/**
 * TodoItem
 * Menampilkan satu item todo dengan aksi selesai, edit, dan hapus.
 * Props:
 *  - todo (object): { id, text, completed }
 *  - onToggle (function): tandai selesai/belum
 *  - onDelete (function): hapus todo
 *  - onEdit (function): ubah teks todo
 */
function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (trimmed === "") {
      setDraft(todo.text);
      setIsEditing(false);
      return;
    }
    onEdit(todo.id, trimmed);
    setIsEditing(false);
  };

  return (
    <li className="group bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm border border-[#22333B]/5 hover:shadow-md transition-shadow">
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        aria-label="Tandai selesai"
        className={`shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
          todo.completed
            ? "bg-[#6B8F71] border-[#6B8F71]"
            : "border-[#22333B]/30 hover:border-[#6B8F71]"
        }`}
      >
        {todo.completed && (
          <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-white" fill="none" strokeWidth="3">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Text / edit input */}
      {isEditing ? (
        <input
          type="text"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && saveEdit()}
          onBlur={saveEdit}
          className="flex-1 border-b-2 border-[#D9A441] outline-none px-1 py-0.5 text-[#22333B]"
        />
      ) : (
        <span
          className={`flex-1 break-words ${
            todo.completed ? "line-through text-[#22333B]/40" : "text-[#22333B]"
          }`}
        >
          {todo.text}
        </span>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setIsEditing((v) => !v)}
          aria-label="Edit tugas"
          className="p-2 rounded-lg hover:bg-[#D9A441]/20 text-[#D9A441]"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 20h9" strokeLinecap="round" />
            <path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          aria-label="Hapus tugas"
          className="p-2 rounded-lg hover:bg-[#B5533C]/20 text-[#B5533C]"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18" strokeLinecap="round" />
            <path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
