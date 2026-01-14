import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { KanbanCard } from '../../types';
import { useStore } from '../../store/useStore';
import { PriorityDot } from './PriorityDot';

interface CardProps {
  card: KanbanCard;
}

export function Card({ card }: CardProps) {
  const deleteCard = useStore((s) => s.deleteCard);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: { type: 'card', card },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        group relative
        bg-surface border border-border-subtle
        rounded-sm
        transition-all duration-150
        cursor-grab active:cursor-grabbing
        ${isDragging
          ? 'opacity-40 scale-[1.02] shadow-lg shadow-void/50 border-amber/30'
          : 'hover:border-border hover:bg-surface-hover'
        }
      `}
      {...attributes}
      {...listeners}
    >
      {/* Card content */}
      <div className="px-3 py-2.5">
        <div className="flex items-center gap-1.5 mb-1">
          <PriorityDot priority={card.priority ?? 'medium'} />
        </div>
        <p className="text-[13px] text-text leading-relaxed pr-4 break-words">
          {card.title}
        </p>
      </div>

      {/* Delete button - appears on hover */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteCard(card.id);
        }}
        className="
          absolute top-2 right-2
          w-5 h-5
          flex items-center justify-center
          text-text-muted
          rounded-sm
          opacity-0 group-hover:opacity-100
          hover:text-text hover:bg-elevated
          transition-all duration-150
        "
        aria-label="Delete card"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
        </svg>
      </button>

      {/* Subtle left accent line */}
      <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-border-subtle rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
