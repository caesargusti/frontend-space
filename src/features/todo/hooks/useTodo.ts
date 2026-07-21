import { useEffect, useState, useMemo, useCallback } from 'react';
import type { Todo, TodoFilter } from '../types/todo';
import { useUndo } from './useUndo';
import { createTodo } from '../utils/createTodo';

// Kunci penyimpanan data di LocalStorage browser
const LOCAL_STORAGE_KEY = 'frontend-space_todos';

// ini mock data
const INITIAL_MOCK_TODOS: Todo[] = [
  { id: '1', title: 'Mock Belajar', completed: false, createdAt: Date.now() - 3000 },
  { id: '2', title: 'Belajar TypeScript', completed: true, createdAt: Date.now() - 2000 },
  { id: '3', title: 'Membuat Aplikasi Todo', completed: false, createdAt: Date.now() - 1000 },
];

// Custom hook khusus untuk mengelola seluruh logika bisnis Todo.
export function useTodo() {
  // untuk memuat prtma kali data dilocal storage
  const initialTodos = useMemo<Todo[]>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Gagal memuat data todo dari localStorage', e);
    }
    return INITIAL_MOCK_TODOS;
  }, []);

  // mnghubungkan array todos ke engine riwayat useUndo
  const {
    state: todos,
    commit,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useUndo<Todo[]>(initialTodos);

//  state untuk dilokal dan juga untuk search
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // state otomatis kesimpan di loacal storage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.error('Gagal menyimpan data todo ke localStorage', e);
    }
  }, [todos]);

  // fungsi untuk nambah todo
  const addTodo = useCallback((title: string) => {
    if (!title.trim()) return;
    const newTodo = createTodo(title);
    commit([newTodo, ...todos]);
  }, [todos, commit]);

  // fungsi editTodo
  const editTodo = useCallback((id: string, newTitle: string) => {
    if (!newTitle.trim()) return;
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, title: newTitle.trim() } : todo
    );
    commit(updated);
  }, [todos, commit]);

  // fungsi deletetodo
  const deleteTodo = useCallback((id: string) => {
    const updated = todos.filter((todo) => todo.id !== id);
    commit(updated);
  }, [todos, commit]);

  // fungsi update sttus togle
  const toggleTodo = useCallback((id: string) => {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    commit(updated);
  }, [todos, commit]);

 // fungssi untuk hapus clear
  const clearCompleted = useCallback(() => {
    const updated = todos.filter((todo) => !todo.completed);
    commit(updated);
  }, [todos, commit]);

  // filter untuk serach tampilkan data 
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter =
        filter === 'all' ||
        (filter === 'active' && !todo.completed) ||
        (filter === 'completed' && todo.completed);
      return matchesSearch && matchesFilter;
    });
  }, [todos, filter, searchQuery]);

  return {
    todos: filteredTodos,
    allTodosCount: todos.length,
    completedCount: todos.filter((t) => t.completed).length,
    activeCount: todos.filter((t) => !t.completed).length,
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
  };
}
