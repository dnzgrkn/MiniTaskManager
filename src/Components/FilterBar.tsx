import type { FilterState, Priority, Status } from '../Interfaces/Task';
import { PRIORITY_LABELS, STATUS_LABELS } from '../Interfaces/Task';

interface FilterBarProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  counts: { total: number; visible: number };
}

const STATUS_OPTIONS: Array<Status | 'all'> = ['all', 'todo', 'in-progress', 'done'];
const PRIORITY_OPTIONS: Array<Priority | 'all'> = ['all', 'low', 'medium', 'high'];

export default function FilterBar({ filter, onFilterChange, counts }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <div className="flex items-center gap-1 bg-cream-100 rounded-lg p-1">
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onFilterChange({ ...filter, status: s })}
            className={
              'px-3 py-1.5 rounded-md font-medium transition ' +
              (filter.status === s
                ? 'bg-cream-200 text-ink-900 shadow-sm'
                : 'text-ink-500 hover:text-ink-900')
            }
          >
            {s === 'all' ? 'Tümü' : STATUS_LABELS[s]}
          </button>
        ))}
      </div>

      <select
        value={filter.priority}
        onChange={(e) => onFilterChange({ ...filter, priority: e.target.value as Priority | 'all' })}
        className="px-3 py-1.5 bg-cream-100 border border-cream-200 rounded-lg text-ink-900"
      >
        {PRIORITY_OPTIONS.map((p) => (
          <option key={p} value={p}>
            {p === 'all' ? 'Tüm öncelikler' : PRIORITY_LABELS[p] + ' öncelik'}
          </option>
        ))}
      </select>

      <span className="ml-auto text-xs text-ink-500">
        {counts.visible} / {counts.total} görev görünüyor
      </span>
    </div>
  );
}
