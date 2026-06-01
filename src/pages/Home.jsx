import { useMemo, useState } from "react";
import Header from "../components/Header";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import FilterButtons from "../components/FilterButtons";
import EmptyState from "../components/EmptyState";
import useLocalStorage from "../hooks/useLocalStorage";

const Home = () => {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("all");

  const addTask = (text) =>
    setTodos([...todos, { id: Date.now(), text, completed: false }]);

  const deleteTask = (id) => setTodos(todos.filter((t) => t.id !== id));

  const toggleTask = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));

  const clearCompleted = () => setTodos(todos.filter((t) => !t.completed));

  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const progress = todos.length ? Math.round((counts.completed / todos.length) * 100) : 0;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-lg mx-auto">
        <Header />

        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white p-6 space-y-5">
          <TodoForm addTask={addTask} />

          {todos.length > 0 && (
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>{counts.completed} of {todos.length} completed</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <FilterButtons filter={filter} setFilter={setFilter} counts={counts} />

          {filteredTodos.length ? (
            <TodoList todos={filteredTodos} toggleTask={toggleTask} deleteTask={deleteTask} />
          ) : (
            <EmptyState filter={filter} />
          )}

          {counts.completed > 0 && (
            <div className="text-center pt-1">
              <button
                onClick={clearCompleted}
                className="text-xs text-gray-400 hover:text-red-500 transition-colors"
              >
                Clear {counts.completed} completed task{counts.completed > 1 ? "s" : ""}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
