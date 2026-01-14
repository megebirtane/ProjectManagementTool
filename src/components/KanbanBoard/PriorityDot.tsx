import type { Priority } from '../../types';
import { priorityConfig } from '../../constants/priority';

interface PriorityDotProps {
  priority: Priority;
  size?: 'sm' | 'md';
}

export function PriorityDot({ priority, size = 'sm' }: PriorityDotProps) {
  const config = priorityConfig[priority];

  const sizeClasses = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
  };

  return (
    <span
      className={`${sizeClasses[size]} rounded-full ${config.color}`}
      title={`${config.label} priority`}
    />
  );
}
