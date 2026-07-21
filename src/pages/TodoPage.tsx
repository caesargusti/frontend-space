import React, { useEffect } from 'react';
import { useTodo } from '../features/todo/hooks/useTodo';
import { TodoForm } from '../features/todo/components/TodoForm';
import { TodoList } from '../features/todo/components/TodoList';
import { TodoToolbar } from '../features/todo/components/TodoToolbar';
import { CheckSquare, Keyboard } from 'lucide-react';

export const TodoPage: React.FC = () => {
  const {
    todos,
    allTodosCount,
    completedCount,
    activeCount,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    addTodo,
    editTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useTodo();

  const isFiltered = searchQuery.trim().length > 0 || filter !== 'all';

  // keyword pakai ctrl z dan ctrl y
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCmdOrCtrl = e.ctrlKey || e.metaKey;
      if (!isCmdOrCtrl) return;

      const key = e.key.toLowerCase();
      if (key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          if (canRedo) redo();
        } else {
          if (canUndo) undo();
        }
      } else if (key === 'y') {
        e.preventDefault();
        if (canRedo) redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, canUndo, canRedo]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-lg space-y-4">
        {/* Header Utama */}
        <header className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-slate-900 flex items-center justify-center text-white">
              <CheckSquare size={16} />
            </div>
            <h1 className="text-base font-semibold text-slate-900">
              Daftar Tugas
            </h1>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            {completedCount} dari {allTodosCount} Selesai
          </span>
        </header>

        {/* Input Form Tugas */}
        <TodoForm onAddTodo={addTodo} />

        {/* Toolbar Pencarian & Filter & Undo/Redo */}
        <TodoToolbar
          filter={filter}
          onFilterChange={setFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClearCompleted={clearCompleted}
          hasCompleted={completedCount > 0}
          activeCount={activeCount}
          onUndo={undo}
          onRedo={redo}
          canUndo={canUndo}
          canRedo={canRedo}
        />

        {/* Daftar Item Todo */}
        <main className="bg-white rounded-lg border border-slate-200 p-2 shadow-sm">
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onDelete={deleteTodo}
            isFiltered={isFiltered}
          />
        </main>

        {/* Info Pintasan Keyboard */}
        <footer className="flex items-center justify-center gap-4 text-xs text-slate-400 pt-2">
          <div className="flex items-center gap-1">
            <Keyboard size={12} />
            <span><kbd className="px-1 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[10px]">Ctrl+Z</kbd> Undo</span>
          </div>
          <div className="flex items-center gap-1">
            <Keyboard size={12} />
            <span><kbd className="px-1 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-[10px]">Ctrl+Y</kbd> Redo</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
