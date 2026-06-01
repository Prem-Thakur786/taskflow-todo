const FilterButtons = ({ filter, setFilter, counts }) => {
  const filters = [
    { key: "all", label: "All", count: counts.all },
    { key: "active", label: "Active", count: counts.active },
    { key: "completed", label: "Done", count: counts.completed },
  ];

  return (
    <div className="flex gap-2 justify-center">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
            filter === key
              ? "bg-indigo-600 text-white shadow"
              : "bg-white text-gray-500 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600"
          }`}
        >
          {label}
          <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${filter === key ? "bg-indigo-500 text-white" : "bg-gray-100 text-gray-500"}`}>
            {count}
          </span>
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;
