import React from 'react';

function Navbar({ totalTasks = 0, completedTasks = 0, darkMode, onToggleDarkMode }) {
  const progress =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <header
      className={`sticky top-0 z-20 backdrop-blur-md border-b transition-colors duration-300 ${
        darkMode
          ? 'bg-slate-900/80 border-slate-800/80'
          : 'bg-white/80 border-slate-200/80'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20">
            ✓
          </div>
          <div>
            <h1
              className={`text-lg font-bold leading-none ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              TaskFlow
            </h1>
            <span
              className={`text-[11px] font-medium ${
                darkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Shaxsiy ish boshqaruvchisi
            </span>
          </div>
        </div>

        {/* Statistika va Theme Tugmasi */}
        <div className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
          <div
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full ${
              darkMode ? 'bg-slate-800/80' : 'bg-slate-100/80'
            }`}
          >
            <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>
              Samaradorlik:
            </span>
            <span className="font-bold text-indigo-500">{progress}%</span>
          </div>

          <div
            className={`px-3 py-1.5 rounded-full font-medium ${
              darkMode
                ? 'bg-slate-800/80 text-slate-300'
                : 'bg-slate-100/80 text-slate-600'
            }`}
          >
            Jami:{' '}
            <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {totalTasks}
            </span>
          </div>

          <div
            className={`hidden sm:block px-3 py-1.5 rounded-full font-medium border ${
              darkMode
                ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800/60'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200/60'
            }`}
          >
            Bajarildi: <span className="font-bold">{completedTasks}</span>
          </div>

          {/* Dark / Light Mode tugmasi */}
          <button
            onClick={onToggleDarkMode}
            title={darkMode ? "Kunduzgi rejimga o'tish" : "Tungi rejimga o'tish"}
            className={`p-2 rounded-xl border transition-all active:scale-95 ${
              darkMode
                ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
            }`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
