// Görev (Task) için tip tanımları.
// Bu klasör, projenin tüm TypeScript interface'lerini ve tip aliaslarını barındırır.

export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  createdAt: string;  // ISO 8601 string
  updatedAt: string;  // ISO 8601 string
}

// Form girişi için yardımcı tip — id/tarih alanları otomatik üretilir.
export type TaskInput = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>;

// Filtreleme durumu
export interface FilterState {
  status: Status | 'all';
  priority: Priority | 'all';
}

// Sabit etiket çevirileri — UI'da kullanılır.
export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Düşük',
  medium: 'Orta',
  high: 'Yüksek',
};

export const STATUS_LABELS: Record<Status, string> = {
  'todo': 'Yapılacak',
  'in-progress': 'Devam Ediyor',
  'done': 'Tamamlandı',
};
