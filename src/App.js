import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import History from './components/History';
import BackgroundIllusion from './components/BackgroundIllusion';

const STORAGE_KEY = 'taskflow_tasks_v1';

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('LocalStorage xatosi:', error);
    }
  }, [tasks]);

  // CREATE
  const handleAddTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  // UPDATE (Status)
  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // UPDATE (Sarlavhani tahrirlash)
  const handleEditTask = (id, newTitle) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  // DELETE
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // CLEAR HISTORY
  const handleClearHistory = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasksList = tasks.filter((task) => task.completed);

  const filteredDashboardTasks =
    activeCategory === 'all'
      ? activeTasks
      : activeTasks.filter((task) => task.category === activeCategory);

  const categoryCounts = {
    all: activeTasks.length,
    work: activeTasks.filter((t) => t.category === 'work').length,
    personal: activeTasks.filter((t) => t.category === 'personal').length,
    study: activeTasks.filter((t) => t.category === 'study').length,
    history: completedTasksList.length,
  };

  return (
    <div className="min-h-screen relative text-slate-800 selection:bg-indigo-100 selection:text-indigo-700">
      {/* Professional 3D Perspektiv va Spotlight Orqa Fon */}
      <BackgroundIllusion />

      <Navbar
        totalTasks={tasks.length}
        completedTasks={completedTasksList.length}
      />

      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-6">
        <Sidebar
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          counts={categoryCounts}
        />

        {activeCategory === 'history' ? (
          <History
            tasks={completedTasksList}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onClearHistory={handleClearHistory}
          />
        ) : (
          <Dashboard
            tasks={filteredDashboardTasks}
            activeCategory={activeCategory}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />
        )}
      </div>
    </div>
  );
}

export default App;
