import { useState } from "react";

const TodoForm = ({ addTask }) => {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    addTask(task.trim());
    setTask("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="What needs to be done?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="flex-1 px-4 py-3 rounded-xl border border-indigo-100 bg-white shadow-sm outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-700 placeholder-gray-400"
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white px-5 py-3 rounded-xl font-semibold shadow-sm transition-all"
      >
        Add
      </button>
    </form>
  );
};

export default TodoForm;
