import React, { useState, useRef, useEffect } from 'react';
import type { Todo } from '../types/todo';
import { Trash2, Edit2, Check, X } from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editTitle.trim() && editTitle.trim() !== todo.title) {
      onEdit(todo.id, editTitle);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className="group flex items-center justify-between px-3 py-2 hover:bg-slate-50 rounded transition-colors">
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <button
          type="button"
          onClick={() => onToggle(todo.id)}
          className={`flex items-center justify-center w-4 h-4 rounded border transition-colors cursor-pointer ${
            todo.completed
              ? 'bg-slate-900 border-slate-900 text-white'
              : 'border-slate-300 hover:border-slate-400 bg-white'
          }`}
        >
          {todo.completed && <Check size={12} className="stroke-[3]" />}
        </button>

        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-white px-2 py-0.5 rounded border border-slate-300 text-slate-800 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
          />
        ) : (
          <span
            onDoubleClick={() => setIsEditing(true)}
            className={`text-sm truncate cursor-pointer ${
              todo.completed ? 'line-through text-slate-400' : 'text-slate-700'
            }`}
            title="Klik dua kali untuk mengedit"
          >
            {todo.title}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity ml-2">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="p-1 text-emerald-600 hover:bg-emerald-50 rounded cursor-pointer"
              title="Simpan"
            >
              <Check size={14} />
            </button>
            <button
              onClick={handleCancel}
              className="p-1 text-slate-400 hover:bg-slate-100 rounded cursor-pointer"
              title="Batal"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded cursor-pointer"
              title="Edit"
            >
              <Edit2 size={13} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded cursor-pointer"
              title="Hapus"
            >
              <Trash2 size={13} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};
