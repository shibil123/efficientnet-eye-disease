// ============================================================
// RetinaAI – Utility Helpers
// ============================================================

import type { ScreeningRecord } from '../types';

// Format ISO date string to readable format
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Short date
export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Generate a demo record ID
export function generateId(): string {
  return `SCR-${Date.now().toString(36).toUpperCase()}`;
}

// Confidence to percentage string
export function toPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

// Truncate long filenames for display
export function truncateFilename(name: string, max = 30): string {
  if (name.length <= max) return name;
  const ext = name.split('.').pop() ?? '';
  return `${name.slice(0, max - ext.length - 4)}...${ext}`;
}

// Save to localStorage (non-sensitive UI state only)
export function saveToLocalStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(`retina_ai_${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

export function loadFromLocalStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`retina_ai_${key}`);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // Ignore parse errors
  }
  return fallback;
}

// ── Demo Data ──────────────────────────────────────────────
export const DEMO_SCREENING_RECORDS: ScreeningRecord[] = [
  {
    id: 'SCR-DEMO-001',
    filename: 'retina_sample_01.jpg',
    uploadDate: '2024-10-15T09:30:00Z',
    status: 'demo',
    isDemo: true,
  },
  {
    id: 'SCR-DEMO-002',
    filename: 'fundus_left_eye.png',
    uploadDate: '2024-10-14T14:15:00Z',
    status: 'demo',
    isDemo: true,
  },
  {
    id: 'SCR-DEMO-003',
    filename: 'odir_patient_023.jpg',
    uploadDate: '2024-10-13T11:00:00Z',
    status: 'demo',
    isDemo: true,
  },
  {
    id: 'SCR-DEMO-004',
    filename: 'fundus_right_eye_hq.jpg',
    uploadDate: '2024-10-12T16:45:00Z',
    status: 'demo',
    isDemo: true,
  },
  {
    id: 'SCR-DEMO-005',
    filename: 'retina_scan_patient7.png',
    uploadDate: '2024-10-11T08:00:00Z',
    status: 'demo',
    isDemo: true,
  },
];

export const DEMO_DISEASE_CHART = [
  { name: 'No Disease', value: 45, fill: '#14b8a6' },
  { name: 'Diabetic Ret.', value: 30, fill: '#3b82f6' },
  { name: 'Glaucoma', value: 15, fill: '#8b5cf6' },
  { name: 'Both', value: 10, fill: '#f59e0b' },
];

export const DEMO_ACTIVITY_CHART = [
  { month: 'May', uploads: 4, analyses: 0 },
  { month: 'Jun', uploads: 7, analyses: 0 },
  { month: 'Jul', uploads: 12, analyses: 0 },
  { month: 'Aug', uploads: 9, analyses: 0 },
  { month: 'Sep', uploads: 18, analyses: 0 },
  { month: 'Oct', uploads: 5, analyses: 0 },
];
