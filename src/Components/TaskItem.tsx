import type { Status, Task } from '../Interfaces/Task';
import { PRIORITY_LABELS, STATUS_LABELS } from '../Interfaces/Task';

interface TaskItemProps {
  task: Task;
  onStatusChange: (id: string, status: Status) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const STATUSES: Status[] = ['todo', 'in-progress', 'done'];

const priorityBarColor = {
  low: 'bg-forest-700',
  medium: 'bg-terra-500',
  high: 'bg-terra-600',
};

const statusBadgeColor = {
  'todo': 'bg-cream-100 text-ink-700',
  'in-progress': 'bg-terra-500/25 text-terra-600',
  'done': 'bg-forest-700/25 text-forest-700',
};

export default function TaskItem({ task, onStatusChange, onEdit, onDelete }: TaskItemProps) {
  const isDone = task.status === 'done';

  return (
    <article className="task-enter group relative bg-cream-100 border border-cream-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
      {/* Priority side bar */}
      <span className={`absolute left-0 top-0 bottom-0 w-1 ${priorityBarColor[task.priority]}`} />

      <div className="pl-5 pr-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${statusBadgeColor[task.status]}`}>
                {STATUS_LABELS[task.status]}
              </span>
              <span className="text-[11px] text-ink-500">
                {PRIORITY_LABELS[task.priority]} öncelik
              </span>
            </div>
            <h3 className={`mt-1.5 font-semibold text-ink-900 ${isDone ? 'line-through text-ink-500' : ''}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className={`mt-1 text-sm text-ink-700 ${isDone ? 'text-ink-300' : ''}`}>
                {task.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => onEdit(task)}
              aria-label="Düzenle"
              className="p-1.5 text-ink-500 hover:text-forest-700 hover:bg-cream-100 rounded-md transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(task.id)}
              aria-label="Sil"
              className="p-1.5 text-ink-500 hover:text-terra-600 hover:bg-cream-100 rounded-md transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
          </div>
        </div>

        {/* Status switcher */}
        <div className="flex items-center gap-1.5 mt-3">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => onStatusChange(task.id, s)}
              className={
                'px-2.5 py-1 text-xs font-medium rounded-md transition ' +
                (task.status === s
                  ? 'bg-forest-700 text-cream-50'
                  : 'bg-cream-100 text-ink-500 hover:bg-cream-200 hover:text-ink-900')
              }
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
