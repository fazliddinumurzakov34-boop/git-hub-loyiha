import React from 'react';

function History({ tasks, onToggleTask, onDeleteTask, onClearHistory }) {
  return (
    <main className="flex-1 space-y-6">
      {/* Yuqori sarlavha va Tarixni tozalash tugmasi */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800">
            📜 Bajarilgan vazifalar tarixi
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Jami yakunlangan vazifalar: {tasks.length} ta
          </p>
        </div>

        {tasks.length > 0 && (
          <button
            onClick={onClearHistory}
            className="px-3.5 py-2 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
          >
            Tarixni tozalash
          </button>
        )}
      </div>

      {/* Tarix ro'yxati */}
      {tasks.length === 0 ? (
        <div className="text-center py-12 bg-white border border-dashed border-gray-200 rounded-xl">
          <p className="text-gray-400 text-sm">
            Tarix hozircha bo'sh. Bajarilgan vazifalar shu yerda saqlanadi.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="p-4 bg-white border border-gray-200 rounded-xl flex items-center justify-between gap-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 text-emerald-500 font-bold">✓</span>
                <div>
                  <p className="font-medium text-gray-500 line-through">
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                    <span className="capitalize bg-gray-100 px-2 py-0.5 rounded">
                      {task.category}
                    </span>
                    <span>•</span>
                    <span>Qo'shilgan: {task.createdAt}</span>
                  </div>
                </div>
              </div>

              {/* Amallar: Qaytarish yoki O'chirish */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => onToggleTask(task.id)}
                  className="px-3 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
                >
                  Qaytarish
                </button>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default History;
