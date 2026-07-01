import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Pelajari React Hooks", completed: false },
    { id: 2, text: "Styling dengan Tailwind CSS", completed: true },
    { id: 3, text: "Kumpulkan tugas praktikum", completed: false },
  ]);

  const remainingCount = todos.filter((t) => !t.completed).length;

  // useEffect: update judul halaman setiap kali jumlah todo berubah
  useEffect(() => {
    document.title =
      remainingCount > 0
        ? `(${remainingCount}) Focus List`
        : "Focus List - Semua selesai!";
  }, [remainingCount]);

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  };

  return (
    <div className="min-h-screen bg-[#EEF2E6] flex justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        <Header remainingCount={remainingCount} />
        <main className="bg-[#F7F5EF] rounded-2xl p-5 sm:p-6 shadow-sm">
          <TodoForm onAdd={addTodo} />
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </main>
        <p className="text-center text-[#22333B]/40 text-xs mt-6">
          Dibuat dengan React + Tailwind CSS
        </p>
      </div>
    </div>
  );
}

export default App;
