import React, { useState } from "react";

/**
 * TodoForm
 * Form input untuk menambahkan todo baru.
 * Props:
 *  - onAdd (function): dipanggil dengan teks todo baru saat submit
 */
function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (trimmed === "") return;
    onAdd(trimmed);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis tugas baru..."
        className="flex-1 bg-white border-2 border-[#22333B]/10 focus:border-[#D9A441] outline-none rounded-xl px-4 py-3 text-[#22333B] placeholder-[#22333B]/40 transition-colors"
      />
      <button
        type="submit"
        className="bg-[#D9A441] hover:bg-[#c4923a] active:scale-95 transition-all text-[#22333B] font-bold rounded-xl px-5 py-3 shadow-sm"
      >
        Tambah
      </button>
    </form>
  );
}

export default TodoForm;
