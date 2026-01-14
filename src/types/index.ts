export type ColumnId = 'todo' | 'in-progress' | 'complete';

export type Priority = 'high' | 'medium' | 'low';

export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  columnId: ColumnId;
  priority: Priority;
  createdAt: number;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface AppState {
  cards: KanbanCard[];
  todos: TodoItem[];
  notes: string;
}

export interface AppActions {
  addCard: (title: string, columnId?: ColumnId, priority?: Priority) => void;
  updateCard: (id: string, updates: Partial<KanbanCard>) => void;
  deleteCard: (id: string) => void;
  moveCard: (id: string, columnId: ColumnId) => void;

  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  promoteTodoToCard: (id: string) => void;

  setNotes: (notes: string) => void;
}

export type Store = AppState & AppActions;
