import React from 'react';
import type { TodoFilter } from '../types/todo';
import { Search, Undo2, Redo2 } from 'lucide-react';

interface TodoToolbarProps {
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearCompleted: () => void;
  hasCompleted: boolean;
  activeCount: number;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const TodoToolbar: React.FC<TodoToolbarProps> = ({
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  onClearCompleted,
  hasCompleted,
  activeCount,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}) => {
  const filters: { value: TodoFilter; label: string }[] = [
    { value: 'all', label: 'Semua' },
    { value: 'active', label: 'Aktif' },
    { value: 'completed', label: 'Selesai' },
  ];

  return (
    <div className="flex flex-col gap-2.5 w-full bg-white p-3 border border-slate-200 rounded-lg shadow-sm">
      {/* Search Input & Undo/Redo Controls */}
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 pointer-events-none text-slate-400">
            <Search size={14} />
          </span>
          <input
            type="text"
            placeholder="Cari tugas..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-400 text-xs"
          />
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 disabled:opacity-30 text-slate-700 border border-slate-200 rounded-md text-xs font-medium cursor-pointer transition-colors"
            title="Undo (Ctrl + Z)"
          >
            <Undo2 size={12} />
            <span>Undo</span>
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 disabled:opacity-30 text-slate-700 border border-slate-200 rounded-md text-xs font-medium cursor-pointer transition-colors"
            title="Redo (Ctrl + Y)"
          >
            <Redo2 size={12} />
            <span>Redo</span>
          </button>
        </div>
      </div>

      {/* Filter Options & Clear Completed */}
      <div className="flex items-center justify-between gap-2 text-xs pt-1 border-t border-slate-100">
        <div className="flex items-center gap-1">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                filter === f.value
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-slate-400">
            Sisa: {activeCount}
          </span>
          {hasCompleted && (
            <button
              onClick={onClearCompleted}
              className="text-red-600 hover:text-red-700 font-medium cursor-pointer hover:underline"
            >
              Hapus Selesai
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
