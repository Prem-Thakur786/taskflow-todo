const EmptyState = ({ filter }) => {
  const messages = {
    all: { icon: "📋", text: "No tasks yet. Add one above!" },
    active: { icon: "✅", text: "No active tasks. You're all caught up!" },
    completed: { icon: "🎯", text: "No completed tasks yet. Keep going!" },
  };

  const { icon, text } = messages[filter] || messages.all;

  return (
    <div className="text-center py-16 text-gray-400">
      <div className="text-5xl mb-3">{icon}</div>
      <p className="text-sm font-medium">{text}</p>
    </div>
  );
};

export default EmptyState;
