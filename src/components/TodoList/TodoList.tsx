import { useState } from 'react';
import { useStore } from '../../store/useStore';

export function TodoList() {
  const todos = useStore((s) => s.todos);
  const addTodo = useStore((s) => s.addTodo);
  const toggleTodo = useStore((s) => s.toggleTodo);
  const deleteTodo = useStore((s) => s.deleteTodo);
  const promoteTodoToCard = useStore((s) => s.promoteTodoToCard);

  const [newTodoText, setNewTodoText] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    addTodo(newTodoText.trim());
    setNewTodoText('');
  };

  const activeTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="shrink-0 h-12 px-4 flex items-center border-b border-border-subtle">
        <span className="text-[11px] uppercase tracking-widest text-text-muted font-medium">
          quick tasks
        </span>
      </div>

      {/* Add todo input */}
      <form onSubmit={handleAddTodo} className="shrink-0 p-3 border-b border-border-subtle">
        <input
          type="text"
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="+ add task"
          className={`
            w-full
            bg-transparent border-b
            px-0 py-2
            text-[13px] text-text
            placeholder:text-text-muted
            focus:outline-none
            transition-colors duration-200
            ${isFocused ? 'border-amber/50' : 'border-border-subtle'}
          `}
        />
      </form>

      {/* Todo list */}
      <div className="flex-1 overflow-y-auto">
        {/* Active todos */}
        <div className="p-2">
          {activeTodos.map((todo, index) => (
            <div
              key={todo.id}
              className="group flex items-start gap-3 py-2 px-2 rounded-sm hover:bg-surface/50 transition-colors animate-slide-up"
              style={{ animationDelay: `${index * 20}ms` }}
            >
              {/* Checkbox */}
              <button
                onClick={() => toggleTodo(todo.id)}
                className="
                  shrink-0 w-4 h-4 mt-0.5
                  bg-elevated border-2 border-amber rounded-sm
                  hover:bg-amber/30
                  transition-colors duration-150
                  flex items-center justify-center
                "
                aria-label="Complete task"
              />

              {/* Text */}
              <span className="flex-1 text-[13px] text-text leading-relaxed break-words">
                {todo.text}
              </span>

              {/* Actions */}
              <div className="shrink-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                <button
                  onClick={() => promoteTodoToCard(todo.id)}
                  className="
                    w-6 h-6 flex items-center justify-center
                    text-text-muted hover:text-amber
                    rounded-sm hover:bg-surface
                    transition-colors duration-150
                  "
                  title="Promote to Kanban"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M6 9V3M6 3L3 6M6 3l3 3" />
                  </svg>
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="
                    w-6 h-6 flex items-center justify-center
                    text-text-muted hover:text-text
                    rounded-sm hover:bg-surface
                    transition-colors duration-150
                  "
                  aria-label="Delete task"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Completed section */}
        {completedTodos.length > 0 && (
          <div className="p-2 border-t border-border-subtle">
            <div className="px-2 py-2 text-[11px] uppercase tracking-widest text-text-muted/60">
              completed · {completedTodos.length}
            </div>
            {completedTodos.map((todo) => (
              <div
                key={todo.id}
                className="group flex items-start gap-3 py-2 px-2 rounded-sm hover:bg-surface/50 transition-colors"
              >
                {/* Checked box */}
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className="
                    shrink-0 w-4 h-4 mt-0.5
                    border border-done/50 bg-done/10 rounded-sm
                    hover:border-done
                    transition-colors duration-150
                    flex items-center justify-center
                  "
                  aria-label="Uncomplete task"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-done">
                    <path d="M2 5l2.5 2.5L8 3" />
                  </svg>
                </button>

                {/* Text - muted and struck */}
                <span className="flex-1 text-[13px] text-text-muted line-through leading-relaxed break-words">
                  {todo.text}
                </span>

                {/* Delete */}
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="
                    shrink-0 w-6 h-6 flex items-center justify-center
                    text-text-muted/50 hover:text-text-muted
                    rounded-sm hover:bg-surface
                    opacity-0 group-hover:opacity-100
                    transition-all duration-150
                  "
                  aria-label="Delete task"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {todos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-text-muted">
            <div className="w-8 h-8 border border-dashed border-border rounded-sm flex items-center justify-center mb-3">
              <span className="text-lg">○</span>
            </div>
            <span className="text-[11px] uppercase tracking-wider">no tasks</span>
          </div>
        )}
      </div>
    </div>
  );
}
