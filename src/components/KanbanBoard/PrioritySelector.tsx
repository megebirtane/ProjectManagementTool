import type { Priority } from '../../types';
import { priorityConfig, priorityOptions } from '../../constants/priority';

interface PrioritySelectorProps {
  value: Priority;
  onChange: (priority: Priority) => void;
}

export function PrioritySelector({ value, onChange }: PrioritySelectorProps) {
  return (
    <div className="flex items-center gap-1">
      {priorityOptions.map((priority) => {
        const config = priorityConfig[priority];
        const isSelected = priority === value;

        return (
          <button
            key={priority}
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              onChange(priority);
            }}
            className={`
              px-2 py-1
              text-[10px] uppercase tracking-wide
              rounded-sm border
              transition-all duration-150
              flex items-center gap-1.5
              ${isSelected
                ? `${config.color} border-transparent text-void font-medium`
                : 'border-border-subtle text-text-muted hover:border-border hover:text-text'
              }
            `}
            title={`Set priority to ${config.label}`}
          >
            {isSelected && (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 5l2 2 4-4" />
              </svg>
            )}
            {config.label}
          </button>
        );
      })}
    </div>
  );
}
