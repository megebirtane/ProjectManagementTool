import type { Priority } from '../../types';
import { priorityConfig, priorityOptions } from '../../constants/priority';

interface PriorityFilterProps {
  activeFilters: Priority[];
  onToggle: (priority: Priority) => void;
  onClear: () => void;
}

export function PriorityFilter({ activeFilters, onToggle, onClear }: PriorityFilterProps) {
  const hasFilters = activeFilters.length > 0 && activeFilters.length < 3;

  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-text-muted uppercase tracking-wide">
        filter:
      </span>

      <div className="flex items-center gap-1">
        {priorityOptions.map((priority) => {
          const config = priorityConfig[priority];
          const isActive = activeFilters.length === 0 || activeFilters.includes(priority);

          return (
            <button
              key={priority}
              type="button"
              onClick={() => onToggle(priority)}
              className={`
                w-5 h-5
                flex items-center justify-center
                rounded-sm border
                transition-all duration-150
                ${isActive
                  ? 'border-border bg-surface-hover'
                  : 'border-transparent opacity-30 hover:opacity-60'
                }
              `}
              title={`${isActive ? 'Hide' : 'Show'} ${config.label} priority`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${config.color}`} />
            </button>
          );
        })}
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={onClear}
          className="text-[10px] text-text-muted hover:text-text transition-colors"
        >
          clear
        </button>
      )}
    </div>
  );
}
