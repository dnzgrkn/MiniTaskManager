import { useEffect, useMemo, useState } from 'react';
import type { FilterState, Status, Task, TaskInput } from '../Interfaces/Task';
import { generateId, loadTasks, saveTasks } from '../utils/storage';
import Header from '../Components/Header';
import TaskForm from '../Components/TaskForm';
import TaskList from '../Components/TaskList';
import FilterBar from '../Components/FilterBar';
import EmptyState from '../Components/EmptyState';

export default function HomePage() {
  // === Tüm state, üst seviyede ana sayfa içinde tutuluyor ===
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filter, setFilter] = useState<FilterState>({ status: 'all', priority: 'all' });

  // Görev değiştikçe LocalStorage'a yaz.
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // ===== CRUD işlemleri =====

  // CREATE
  const handleCreate = (input: TaskInput) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      id: generateId(),
      ...input,
      createdAt: now,
      updatedAt: now,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // UPDATE — düzenleme veya statü güncellemesi
  const handleUpdate = (input: TaskInput) => {
    if (!editingTask) return;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === editingTask.id
          ? { ...t, ...input, updatedAt: new Date().toISOString() }
          : t
      )
    );
    setEditingTask(null);
  };

  const handleStatusChange = (id: string, status: Status) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t))
    );
  };

  // DELETE
  const handleDelete = (id: string) => {
    if (!confirm('Bu görevi silmek istediğinden emin misin?')) return;
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask?.id === id) setEditingTask(null);
  };

  // ===== Türetilmiş veri =====

  const visibleTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filter.status !== 'all' && t.status !== filter.status) return false;
      if (filter.priority !== 'all' && t.priority !== filter.priority) return false;
      return true;
    });
  }, [tasks, filter]);

  const doneCount = useMemo(() => tasks.filter((t) => t.status === 'done').length, [tasks]);

  return (
    <div className="min-h-full">
      <Header totalCount={tasks.length} doneCount={doneCount} />

      <main className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        <TaskForm
          editingTask={editingTask}
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onCancelEdit={() => setEditingTask(null)}
        />

        {tasks.length > 0 && (
          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            counts={{ total: tasks.length, visible: visibleTasks.length }}
          />
        )}

        {tasks.length === 0 ? (
          <EmptyState
            message="Henüz hiç görev yok"
            hint="Yukarıdaki formdan ilk görevini ekle"
          />
        ) : visibleTasks.length === 0 ? (
          <EmptyState
            message="Bu filtreyle eşleşen görev yok"
            hint="Filtreleri değiştirip tekrar dene"
          />
        ) : (
          <TaskList
            tasks={visibleTasks}
            onStatusChange={handleStatusChange}
            onEdit={(t) => setEditingTask(t)}
            onDelete={handleDelete}
          />
        )}

        <footer className="pt-4 pb-12 text-center text-xs text-ink-500">
          Veriler tarayıcının LocalStorage'ında saklanır.
        </footer>
      </main>
    </div>
  );
}
