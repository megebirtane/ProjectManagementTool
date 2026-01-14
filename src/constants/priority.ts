import type { Priority } from '../types';

export interface PriorityConfig {
  label: string;
  color: string;
  textColor: string;
  sortOrder: number;
}

export const priorityConfig: Record<Priority, PriorityConfig> = {
  high: {
    label: 'High',
    color: 'bg-priority-high',
    textColor: 'text-priority-high',
    sortOrder: 1,
  },
  medium: {
    label: 'Medium',
    color: 'bg-priority-medium',
    textColor: 'text-priority-medium',
    sortOrder: 2,
  },
  low: {
    label: 'Low',
    color: 'bg-priority-low',
    textColor: 'text-priority-low',
    sortOrder: 3,
  },
};

export const priorityOptions: Priority[] = ['high', 'medium', 'low'];
