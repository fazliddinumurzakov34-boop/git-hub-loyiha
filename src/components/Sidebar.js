import React from 'react';

const CATEGORIES = [
  { id: 'all', label: 'Barchasi', icon: '📋' },
  { id: 'work', label: 'Ish', icon: '💼' },
  { id: 'personal', label: 'Shaxsiy', icon: '🏠' },
  { id: 'study', label: "O'qish", icon: '📚' },
];

function Sidebar({ activeCategory, onSelectCategory, counts = {}, darkMode }) {
  const isHistoryActive = activeCategory === 'history';

  return (
    <aside className="w-full md:w-64 shrink-0">
      <div
        className={`backdrop-blur-md border rounded-2xl p-3.5 shadow-sm transition-colors duration-300 ${
          darkMode
            ? 'bg-slate-900/75 border-slate-800/80'
            : 'bg-white/90 border-slate-200/80'
        }`}
      >
        <p className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Kategoriyalar
        </p>

        <nav className="mt-1 flex md:flex-col gap-1.5 overflow-x-auto">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const count = counts[category.id] || 0;

            return (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                    : darkMode
                    ? 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span>{category.icon}</span>
                  <span>{category.label}</span>
                </div>

                <span
                  className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white font-semibold'
                      : darkMode
                      ? 'bg-slate-800 text-slate-400'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          <div
            className={`hidden md:block my-2 border-t ${
              darkMode ? 'border-slate-800' : 'border-slate-100'
            }`}
          />

          {/* Tarix sahifasi */}
          <button
            onClick={() => onSelectCategory('history')}
            className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              isHistoryActive
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/25'
                : darkMode
                ? 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span>📜</span>
              <span>Tarix</span>
            </div>

            <span
              className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                isHistoryActive
                  ? 'bg-white/20 text-white font-semibold'
                  : darkMode
                  ? 'bg-slate-800 text-slate-400'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {counts.history || 0}
            </span>
          </button>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
