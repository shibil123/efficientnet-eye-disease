// ============================================================
// RetinaAI – API Service Layer
// All calls are wrapped so the frontend stays functional when
// the backend is offline.
// ============================================================

import type {
  ApiHealthResponse,
  UploadResponse,
  AnalyzeResponse,
  ScreeningRecord,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api';

// Utility: safe fetch with timeout + offline fallback
async function safeFetch<T>(
  url: string,
  options?: RequestInit,
  fallback?: T
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch {
    clearTimeout(timeoutId);
    if (fallback !== undefined) return fallback;
    throw new Error('Backend unavailable');
  }
}

// ── Health ───────────────────────────────────────────────────
export async function checkHealth(): Promise<ApiHealthResponse> {
  return safeFetch<ApiHealthResponse>(
    `${API_BASE_URL}/health`,
    undefined,
    {
      status: 'error',
      message: 'Backend is offline. Frontend running in standalone mode.',
      modelAvailable: false,
    }
  );
}

// ── Upload ───────────────────────────────────────────────────
export async function uploadImage(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  return safeFetch<UploadResponse>(
    `${API_BASE_URL}/upload`,
    { method: 'POST', body: formData },
    {
      success: true,
      filename: file.name,
      message:
        'Backend offline – image stored locally for demonstration purposes.',
    }
  );
}

// ── Analyze ──────────────────────────────────────────────────
export async function analyzeImage(fileId?: string): Promise<AnalyzeResponse> {
  return safeFetch<AnalyzeResponse>(
    `${API_BASE_URL}/analyze`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ file_id: fileId }),
    },
    {
      success: false,
      status: 'pending_model',
      message:
        'AI model integration is pending. The image has been selected successfully, but no diagnostic prediction has been generated.',
    }
  );
}

// ── History ──────────────────────────────────────────────────
export async function fetchHistory(): Promise<ScreeningRecord[]> {
  return safeFetch<ScreeningRecord[]>(
    `${API_BASE_URL}/history`,
    undefined,
    [] // Offline fallback – local demo data will be used in component
  );
}
