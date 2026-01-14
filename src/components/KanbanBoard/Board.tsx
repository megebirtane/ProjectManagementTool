import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useStore } from '../../store/useStore';
import type { ColumnId, KanbanCard, Priority } from '../../types';
import { priorityConfig, priorityOptions } from '../../constants/priority';
import { Column } from './Column';
import { Card } from './Card';
import { PrioritySelector } from './PrioritySelector';
import { PriorityFilter } from './PriorityFilter';

const columns: { id: ColumnId; title: string }[] = [
  { id: 'todo', title: 'to-do' },
  { id: 'in-progress', title: 'in progress' },
  { id: 'complete', title: 'done' },
];

export function Board() {
  const cards = useStore((s) => s.cards);
  const addCard = useStore((s) => s.addCard);
  const moveCard = useStore((s) => s.moveCard);

  const [activeCard, setActiveCard] = useState<KanbanCard | null>(null);
  const [newCardText, setNewCardText] = useState('');
  const [newCardPriority, setNewCardPriority] = useState<Priority>('medium');
  const [isFocused, setIsFocused] = useState(false);
  const [priorityFilters, setPriorityFilters] = useState<Priority[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const card = cards.find((c) => c.id === active.id);
    if (card) setActiveCard(card);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeCard = cards.find((c) => c.id === active.id);
    if (!activeCard) return;

    const overData = over.data.current;

    if (overData?.type === 'column') {
      const newColumnId = overData.columnId as ColumnId;
      if (activeCard.columnId !== newColumnId) {
        moveCard(activeCard.id, newColumnId);
      }
    } else if (overData?.type === 'card') {
      const overCard = overData.card as KanbanCard;
      if (activeCard.columnId !== overCard.columnId) {
        moveCard(activeCard.id, overCard.columnId);
      }
    }
  };

  const handleDragEnd = (_event: DragEndEvent) => {
    setActiveCard(null);
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardText.trim()) return;
    addCard(newCardText.trim(), 'todo', newCardPriority);
    setNewCardText('');
    setNewCardPriority('medium');
  };

  const handleTogglePriorityFilter = (priority: Priority) => {
    setPriorityFilters((current) => {
      if (current.length === 0) {
        return priorityOptions.filter((p) => p !== priority);
      }

      if (current.includes(priority)) {
        const newFilters = current.filter((p) => p !== priority);
        return newFilters.length === 0 ? [] : newFilters;
      }

      return [...current, priority];
    });
  };

  const handleClearFilters = () => {
    setPriorityFilters([]);
  };

  const sortCardsByPriority = (cardsToSort: KanbanCard[]): KanbanCard[] => {
    return [...cardsToSort].sort((a, b) => {
      const priorityA = priorityConfig[a.priority ?? 'medium'].sortOrder;
      const priorityB = priorityConfig[b.priority ?? 'medium'].sortOrder;

      if (priorityA !== priorityB) {
        return priorityA - priorityB;
      }

      return b.createdAt - a.createdAt;
    });
  };

  const getColumnCards = (columnId: ColumnId) => {
    let columnCards = cards.filter((c) => c.columnId === columnId);

    if (priorityFilters.length > 0) {
      columnCards = columnCards.filter((c) =>
        priorityFilters.includes(c.priority ?? 'medium')
      );
    }

    return sortCardsByPriority(columnCards);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header with filter */}
      <div className="shrink-0 px-3 py-2 flex items-center justify-between border-b border-border-subtle">
        <span className="text-[11px] text-text-muted uppercase tracking-widest">
          board
        </span>
        <PriorityFilter
          activeFilters={priorityFilters}
          onToggle={handleTogglePriorityFilter}
          onClear={handleClearFilters}
        />
      </div>

      {/* Add card input */}
      <form onSubmit={handleAddCard} className="shrink-0 p-3">
        <div className={`
          relative
          transition-all duration-200
          ${isFocused ? 'transform -translate-y-px' : ''}
        `}>
          <input
            type="text"
            value={newCardText}
            onChange={(e) => setNewCardText(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="+ add card"
            className={`
              w-full
              bg-surface border rounded-sm
              px-3 py-2.5
              text-[13px] text-text
              placeholder:text-text-muted
              focus:outline-none
              transition-all duration-200
              ${isFocused
                ? 'border-amber/50 bg-surface-hover shadow-sm shadow-amber/5'
                : 'border-border-subtle hover:border-border'
              }
            `}
          />
          {/* Subtle glow effect when focused */}
          {isFocused && (
            <div className="absolute inset-0 rounded-sm bg-amber/5 pointer-events-none animate-fade-in" />
          )}
        </div>

        {/* Priority selector - shown when input is focused or has text */}
        {(isFocused || newCardText) && (
          <div className="mt-2 flex items-center justify-between animate-fade-in">
            <PrioritySelector
              value={newCardPriority}
              onChange={setNewCardPriority}
            />
            <span className="text-[10px] text-text-muted">
              press enter to add
            </span>
          </div>
        )}
      </form>

      {/* Kanban columns */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 grid grid-cols-3 min-h-0 border-t border-border-subtle">
          {columns.map((col, index) => (
            <div
              key={col.id}
              className={index < columns.length - 1 ? 'border-r border-border-subtle' : ''}
            >
              <Column
                id={col.id}
                title={col.title}
                cards={getColumnCards(col.id)}
              />
            </div>
          ))}
        </div>

        {/* Drag overlay */}
        <DragOverlay>
          {activeCard ? (
            <div className="opacity-90 rotate-2 scale-105">
              <Card card={activeCard} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
