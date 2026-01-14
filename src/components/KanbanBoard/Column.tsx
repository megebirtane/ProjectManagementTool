import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { KanbanCard, ColumnId } from '../../types';
import { Card } from './Card';

interface ColumnProps {
  id: ColumnId;
  title: string;
  cards: KanbanCard[];
}

const columnConfig: Record<ColumnId, { label: string; color: string; icon: string }> = {
  'todo': {
    label: 'to do',
    color: 'bg-idle',
    icon: '○'
  },
  'in-progress': {
    label: 'in progress',
    color: 'bg-active',
    icon: '◐'
  },
  'complete': {
    label: 'done',
    color: 'bg-done',
    icon: '●'
  },
};

export function Column({ id, cards }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
    data: { type: 'column', columnId: id },
  });

  const config = columnConfig[id];

  return (
    <div className="flex flex-col h-full">
      {/* Column header */}
      <div className="shrink-0 px-3 py-3 flex items-center gap-2">
        <span className={`w-1.5 h-1.5 rounded-full ${config.color}`} />
        <span className="text-[11px] uppercase tracking-widest text-text-muted font-medium">
          {config.label}
        </span>
        <span className="text-[11px] text-text-muted/60 tabular-nums">
          {cards.length}
        </span>
      </div>

      {/* Cards container */}
      <div
        ref={setNodeRef}
        className={`
          flex-1 px-2 pb-3 overflow-y-auto
          transition-colors duration-200
          ${isOver ? 'bg-amber-glow' : ''}
        `}
      >
        <SortableContext items={cards.map(c => c.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-2">
            {cards.map((card, index) => (
              <div
                key={card.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <Card card={card} />
              </div>
            ))}
          </div>
        </SortableContext>

        {/* Empty state */}
        {cards.length === 0 && (
          <div className={`
            h-20 border border-dashed border-border-subtle rounded-sm
            flex items-center justify-center
            transition-colors duration-200
            ${isOver ? 'border-amber/40 bg-amber-glow' : ''}
          `}>
            <span className="text-[11px] text-text-muted/50">
              {isOver ? 'drop here' : 'empty'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
