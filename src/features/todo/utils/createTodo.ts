import type { Todo } from '../types/todo';

export const createTodo = (title: string): Todo => {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
    title: title.trim(),
    completed: false,
    createdAt: Date.now(),
  };
};