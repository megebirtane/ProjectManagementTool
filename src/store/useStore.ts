import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Store, ColumnId, Priority } from '../types';

const generateId = () => Math.random().toString(36).substring(2, 11);

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      cards: [],
      todos: [],
      notes: '',

      addCard: (title, columnId = 'todo', priority = 'medium') => {
        const newCard = {
          id: generateId(),
          title,
          columnId,
          priority: priority as Priority,
          createdAt: Date.now(),
        };
        set((state) => ({ cards: [...state.cards, newCard] }));
      },

      updateCard: (id, updates) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === id ? { ...card, ...updates } : card
          ),
        }));
      },

      deleteCard: (id) => {
        set((state) => ({
          cards: state.cards.filter((card) => card.id !== id),
        }));
      },

      moveCard: (id, columnId) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === id ? { ...card, columnId } : card
          ),
        }));
      },

      addTodo: (text) => {
        const newTodo = {
          id: generateId(),
          text,
          completed: false,
          createdAt: Date.now(),
        };
        set((state) => ({ todos: [...state.todos, newTodo] }));
      },

      toggleTodo: (id) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        }));
      },

      deleteTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },

      promoteTodoToCard: (id) => {
        const todo = get().todos.find((t) => t.id === id);
        if (!todo) return;

        const newCard = {
          id: generateId(),
          title: todo.text,
          columnId: 'todo' as ColumnId,
          priority: 'medium' as Priority,
          createdAt: Date.now(),
        };

        set((state) => ({
          cards: [...state.cards, newCard],
          todos: state.todos.filter((t) => t.id !== id),
        }));
      },

      setNotes: (notes) => {
        set({ notes });
      },
    }),
    {
      name: 'vibe-project-storage',
    }
  )
);
