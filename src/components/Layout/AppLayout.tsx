import type { ReactNode } from 'react';

interface AppLayoutProps {
  kanban: ReactNode;
  todoList: ReactNode;
  notes: ReactNode;
}

export function AppLayout({ kanban, todoList, notes }: AppLayoutProps) {
  return (
    <div className="h-screen flex flex-col bg-bg">
      {/* Header - minimal, functional */}
      <header className="shrink-0 h-12 px-5 flex items-center justify-between border-b border-border-subtle">
        <div className="flex items-center gap-3">
          {/* Logo mark - simple geometric */}
          <div className="relative">
            <div className="w-2 h-2 bg-amber rounded-sm" />
            <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-amber/30 rounded-sm" />
          </div>
          <span className="text-sm text-text font-medium tracking-tight">
            Project Management Tool
          </span>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <span className="w-1.5 h-1.5 bg-done rounded-full animate-pulse" />
          <span>synced</span>
        </div>
      </header>

      {/* Main content - 3 panel layout */}
      <main className="flex-1 grid grid-cols-[1fr_260px_300px] min-h-0">
        {/* Kanban - largest panel */}
        <section className="border-r border-border-subtle overflow-hidden">
          {kanban}
        </section>

        {/* Todo list - narrow panel */}
        <section className="border-r border-border-subtle overflow-hidden bg-void/30">
          {todoList}
        </section>

        {/* Notes - rightmost panel */}
        <section className="overflow-hidden bg-void/50">
          {notes}
        </section>
      </main>
    </div>
  );
}
