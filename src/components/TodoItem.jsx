const TodoItem = ({ todo, toggleTask, deleteTask }) => (
  <div className="todo-item flex justify-between items-center p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
    <label className="flex items-center gap-3 cursor-pointer flex-1 min-w-0">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTask(todo.id)}
      />
      <span className={`truncate transition-all ${todo.completed ? "line-through text-gray-400" : "text-gray-700"}`}>
        {todo.text}
      </span>
    </label>

    <button
      onClick={() => deleteTask(todo.id)}
      title="Delete task"
      className="ml-3 p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1H5" />
      </svg>
    </button>
  </div>
);

export default TodoItem;
