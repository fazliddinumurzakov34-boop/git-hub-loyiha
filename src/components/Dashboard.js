import React, { useState } from 'react';

const CATEGORY_LABELS = {
  all: 'Barcha vazifalar',
  work: 'Ish',
  personal: 'Shaxsiy',
  study: "O'qish",
};

const PRIORITY_BADGES = {
  low: { label: 'Past', className: 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' },
  medium: { label: "O'rta", className: 'bg-amber-50 text-amber-700 border border-amber-200/60' },
  high: { label: 'Yuqori', className: 'bg-red-50 text-red-700 border border-red-200/60' },
};

function Dashboard({
  tasks,
  activeCategory,
  onAddTask,
  onToggleTask,
  onEditTask,
  onDeleteTask,
}) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('work');
  const [priority, setPriority] = useState('medium');
  const [searchQuery, setSearchQuery] = useState('');

  // Tahrirlash (Edit) holatlari
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      id: Date.now().toString(),
      title: title.trim(),
      category,
      priority,
      completed: false,
      createdAt: new Date().toLocaleDateString('uz-UZ'),
    });

    setTitle('');
  };

  // Tahrirlashni boshlash
  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  // Tahrirlangan matnni saqlash
  const saveEdit = (id) => {
    if (!editTitle.trim()) return;
    onEditTask(id, editTitle.trim());
    setEditingId(null);
  };

  // Qidiruv bo'yicha filtrlash
  const searchedTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="flex-1 space-y-6">
      {/* 1. Yangi vazifa qo'shish formasi */}
      <div className="bg-white/90 backdrop-blur-sm border border-slate-200/80 rounded-2xl p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-800 mb-3.5 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
          Yangi vazifa qo'shish
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Nima qilish kerak?..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-4 py-2.5 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          >
            <option value="work">💼 Ish</option>
            <option value="personal">🏠 Shaxsiy</option>
            <option value="study">📚 O'qish</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          >
            <option value="low">🟢 Past</option>
            <option value="medium">🟡 O'rta</option>
            <option value="high">🔴 Yuqori</option>
          </select>

          <button
            type="submit"
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-sm font-semibold rounded-xl transition-all shrink-0 shadow-md shadow-indigo-500/20 active:scale-95"
          >
            + Qo'shish
          </button>
        </form>
      </div>

      {/* 2. Sarlavha va Qidiruv paneli */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h3 className="text-lg font-bold text-slate-800">
            {CATEGORY_LABELS[activeCategory]}
          </h3>
          <span className="px-2.5 py-0.5 text-xs font-semibold bg-indigo-100/80 text-indigo-700 rounded-full">
            {searchedTasks.length}
          </span>
        </div>

        {/* Qidiruv maydoni */}
        <input
          type="text"
          placeholder="🔍 Vazifani qidirish..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-64 px-3.5 py-2 text-xs bg-white/90 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
        />
      </div>

      {/* 3. Vazifalar ro'yxati */}
      {searchedTasks.length === 0 ? (
        <div className="text-center py-14 bg-white/70 backdrop-blur-sm border border-dashed border-slate-300 rounded-2xl">
          <p className="text-slate-400 text-sm font-medium">
            {searchQuery
              ? "Qidiruv bo'yicha hech narsa topilmadi"
              : "Bu bo'limda hozircha vazifalar yo'q"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {searchedTasks.map((task) => {
            const priorityInfo =
              PRIORITY_BADGES[task.priority] || PRIORITY_BADGES.medium;
            const isEditing = editingId === task.id;

            return (
              <div
                key={task.id}
                className="group p-4 bg-white/90 backdrop-blur-sm border border-slate-200/80 rounded-2xl flex items-center justify-between gap-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                {/* Chap qism */}
                <div className="flex items-start gap-3.5 flex-1">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.id)}
                    title="Bajarildi deb belgilash"
                    className="mt-1 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />

                  <div className="flex-1">
                    {isEditing ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(task.id)}
                          autoFocus
                          className="flex-1 px-3 py-1 text-sm border border-indigo-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                        />
                        <button
                          onClick={() => saveEdit(task.id)}
                          className="px-3 py-1 text-xs font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                        >
                          Saqlash
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200"
                        >
                          Bekor
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="font-semibold text-slate-800">
                          {task.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs">
                          <span className="capitalize bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md font-medium">
                            {task.category}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-md font-medium ${priorityInfo.className}`}
                          >
                            {priorityInfo.label}
                          </span>
                          <span className="text-slate-400">
                            • {task.createdAt}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* O'ng qism: Tahrirlash va O'chirish */}
                {!isEditing && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => startEditing(task)}
                      className="px-3 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50/80 hover:bg-indigo-100 rounded-lg transition-colors"
                    >
                      Tahrirlash
                    </button>
                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50/80 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      O'chirish
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default Dashboard;
