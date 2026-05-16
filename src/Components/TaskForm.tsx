import { useEffect, useState } from 'react';
import type { Priority, Task, TaskInput } from '../Interfaces/Task';
import { PRIORITY_LABELS } from '../Interfaces/Task';

interface TaskFormProps {
  editingTask: Task | null;
  onSubmit: (data: TaskInput) => void;
  onCancelEdit: () => void;
}

const PRIORITIES: Priority[] = ['low', 'medium', 'high'];

export default function TaskForm({ editingTask, onSubmit, onCancelEdit }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const isEditing = editingTask !== null;

  // Düzenleme moduna girdiğimizde formu doldur.
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit({
      title: trimmed,
      description: description.trim(),
      priority,
      status: editingTask?.status ?? 'todo',
    });
    if (!isEditing) {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-cream-100 border border-cream-200 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-2xl text-forest-900 italic">
          {isEditing ? 'Görevi düzenle' : 'Yeni görev'}
        </h2>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-sm text-ink-500 hover:text-ink-900 transition"
          >
            iptal
          </button>
        )}
      </div>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Görev başlığı (ör. Veri Tabanı projesi raporu)"
        maxLength={120}
        className="w-full px-3 py-2.5 rounded-lg border border-cream-200 bg-cream-50 text-ink-900 placeholder:text-ink-300 focus:bg-cream-100 transition"
        required
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Açıklama (opsiyonel)"
        maxLength={400}
        rows={2}
        className="w-full mt-3 px-3 py-2.5 rounded-lg border border-cream-200 bg-cream-50 text-ink-900 placeholder:text-ink-300 focus:bg-cream-100 transition resize-none"
      />

      <div className="flex items-center justify-between mt-4 gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-cream-100 rounded-lg">
          {PRIORITIES.map((p) => (
            <button
              type="button"
              key={p}
              onClick={() => setPriority(p)}
              className={
                'px-3 py-1.5 text-sm font-medium rounded-md transition ' +
                (priority === p
                  ? 'bg-cream-200 text-ink-900 shadow-sm'
                  : 'text-ink-500 hover:text-ink-900')
              }
            >
              <span
                className={
                  'inline-block w-2 h-2 rounded-full mr-1.5 ' +
                  (p === 'high' ? 'bg-terra-600' : p === 'medium' ? 'bg-terra-500' : 'bg-forest-700')
                }
              />
              {PRIORITY_LABELS[p]}
            </button>
          ))}
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-forest-700 hover:bg-forest-800 active:bg-forest-900 text-cream-50 font-medium rounded-lg transition shadow-sm"
        >
          {isEditing ? 'Güncelle' : 'Ekle'}
        </button>
      </div>
    </form>
  );
}
