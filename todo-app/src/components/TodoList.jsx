import React from "react";
import TodoItem from "./TodoItem";

/**
 * TodoList
 * Merender daftar TodoItem, atau pesan kosong jika belum ada todo.
 * Props:
 *  - todos (array): daftar todo { id, text, completed }
 *  - onToggle, onDelete, onEdit (function): diteruskan ke TodoItem
 */
function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-[#22333B]/40">
        <p className="font-serif text-lg">Belum ada tugas.</p>
        <p className="text-sm mt-1">Tambahkan tugas pertamamu di atas.</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;
