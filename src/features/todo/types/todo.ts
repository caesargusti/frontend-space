// types data todo
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

// toddo filter types
export type TodoFilter = 'all' | 'active' | 'completed';