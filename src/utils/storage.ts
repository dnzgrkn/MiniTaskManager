import type { Task } from '../Interfaces/Task';

const STORAGE_KEY = 'mini-task-manager:tasks';

/**
 * LocalStorage'dan tüm görevleri yükler.
 * Hatalı/eksik veride boş dizi döner.
 */
export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Task[];
  } catch {
    return [];
  }
}

/**
 * Görev listesini LocalStorage'a kaydeder.
 */
export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * Yeni benzersiz ID üretir.
 * crypto.randomUUID() modern tarayıcılarda mevcuttur; yedek olarak timestamp kullanılır.
 */
export function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
