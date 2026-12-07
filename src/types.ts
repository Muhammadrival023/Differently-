export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'important-urgent' | 'important-not-urgent' | 'not-important-urgent' | 'not-important-not-urgent';
  project?: string;
  dueDate?: string;
  tags?: string[];
  pomodorosEstimated?: number;
  pomodorosCompleted?: number;
}

export interface Routine {
  id: string;
  title: string;
  type: 'todo' | 'timer';
  pomodoros?: number;
  frequency: 'daily' | 'weekly' | 'monthly';
  days?: number[]; // 0-6 for Sun-Sat
  project?: string;
  time?: string;
  completedToday: boolean;
}

export interface TrackerItem {
  id: string;
  time: string;
  title: string;
  category: 'water' | 'meal' | 'med' | 'snack' | 'custom';
  completed: boolean;
}

export interface BrainDumpNote {
  id: string;
  title: string;
  content: string;
  tag: string;
  timestamp: string;
}

export interface Article {
  id: string;
  title: string;
  category: 'Fungsi Eksekutif' | 'Regulasi Emosi' | 'Manajemen Waktu' | 'Neurosains' | 'Strategi Harian';
  readTime: string;
  tldr: string[];
  content: string;
  journalReference: string;
  bookmarked?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  mode: 'scientific' | 'curhat';
  journalReference?: string;
}

export interface EmotionEntry {
  id: string;
  date: string; // kunci tanggal lokal YYYY-MM-DD
  time: string; // HH:MM
  emotion: string;
  trigger: string;
}

export interface Project {
  id: string;
  name: string;
  color: string;
  summary: string;
  details: string;
}

export interface Sticker {
  id: string;
  name: string;
  category: 'Neurodiversitas' | 'Alam & harian' | 'Suasana hati' | 'Makanan' | 'Hewan' | 'Fokus & tugas' | 'Kata';
  icon: string;
  unlocked: boolean;
  description: string;
}
