import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Trash2, Plus, Filter } from "lucide-react";

export default function TodoApp() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("todos"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [openFilter, setOpenFilter] = useState(false);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: input, completed: false },
    ]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "incomplete") return !t.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 flex justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white backdrop-blur-lg border border-white/40 p-8 rounded-3xl shadow-2xl w-full max-w-lg"
      >
        <h1 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-indigo-500 to-purple-500 text-transparent bg-clip-text">
          Task Manager
        </h1>

        <div className="flex gap-3 mb-6">
          <input
            className="border p-3 flex-1 rounded-2xl shadow-sm focus:ring-2 focus:ring-purple-400 outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
          />
          <button
            onClick={addTodo}
            className="bg-purple-600 text-white px-4 flex items-center justify-center rounded-2xl shadow-lg hover:bg-purple-700 transition"
          >
            <Plus size={20} />
          </button>
          <button
            onClick={() => setOpenFilter(!openFilter)}
            className="bg-gray-200 p-3 rounded-2xl hover:bg-gray-300 transition"
          >
            <Filter size={20} />
          </button>
        </div>

        {openFilter && (
          <div className="flex justify-between mb-6 bg-gray-100 p-3 rounded-2xl shadow-sm">
            <button
              className={`px-3 py-1 rounded-xl ${
                filter === "all" ? "bg-purple-600 text-white" : "bg-gray-300"
              }`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className={`px-3 py-1 rounded-xl ${
                filter === "completed"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-300"
              }`}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
            <button
              className={`px-3 py-1 rounded-xl ${
                filter === "incomplete"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-300"
              }`}
              onClick={() => setFilter("incomplete")}
            >
              Incomplete
            </button>
          </div>
        )}

        <ul className="space-y-3">
          {filteredTodos.map((todo) => (
            <motion.li
              key={todo.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="flex justify-between items-center bg-gray-100 p-4 rounded-2xl shadow"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                  className="w-5 h-5 accent-purple-600"
                />
                <span
                  className={
                    todo.completed
                      ? "line-through text-gray-500 text-lg"
                      : "text-lg"
                  }
                >
                  {todo.text}
                </span>
              </div>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                <Trash2 size={20} />
              </button>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}