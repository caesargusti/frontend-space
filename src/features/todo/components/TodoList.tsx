import React from 'react';
import type { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';
import { CheckCircle2 } from 'lucide-react';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
  onDelete: (id: string) => void;
  isFiltered: boolean;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggle,
  onEdit,
  onDelete,
  isFiltered,
}) => {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-slate-50 border border-dashed border-slate-200 rounded-lg text-center">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2 text-slate-400">
          <CheckCircle2 size={20} />
        </div>
        <p className="text-slate-600 font-medium text-xs">
          {isFiltered ? 'Tidak ada tugas yang cocok dengan filter' : 'Belum ada tugas'}
        </p>
        <p className="text-slate-400 text-[11px] mt-0.5">
          {isFiltered
            ? 'Coba ubah kata kunci pencarian atau pengaturan filter'
            : 'Ketik tugas baru Anda di atas untuk memulai!'}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
