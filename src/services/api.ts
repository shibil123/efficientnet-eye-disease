// ============================================================
// EfficientNet Eye Disease Detection – API Service Layer
// All calls are wrapped so the frontend stays functional when
// the backend is offline (demo mode).
// ============================================================

import type {
  ApiHealthResponse,
  UploadResponse,
  AnalyzeResponse,
  ScreeningRecord,
} from '../types';

// VITE_API_URL must be set in your Vercel/Netlify environment variables.
// When empty, the frontend runs fully in demo/offline mode.
const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';

// Utility: safe fetch with timeout + offline fallback
async function safeFetch<T>(
  url: string,
  options?: RequestInit,
  fallback?: T
): Promise<T> {
  // If no API URL is configured, immediately return the fallback (demo mode)
  if (!url.startsWith('http')) {
    if (fallback !== undefined) return fallback;
    throw new Error('API not configured');
  }
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (err) {
    clearTimeout(timeoutId);
    if (fallback !== undefined) return fallback;
    throw new Error('Backend unavailable');
  }
}

// ── Health ───────────────────────────────────────────────────
export async function checkHealth(): Promise<ApiHealthResponse> {
  return safeFetch<ApiHealthResponse>(
    API_BASE_URL ? `${API_BASE_URL}/health` : '',
    undefined,
    {
      status: 'error',
      message: API_BASE_URL
        ? 'Backend is offline. Frontend running in demo mode.'
        : 'No API configured. Frontend running in demo mode.',
      modelAvailable: false,
    }
  );
}

// ── Upload ───────────────────────────────────────────────────
export async function uploadImage(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  // Backend returns snake_case (file_id) — normalise to camelCase here
  type RawUpload = { success: boolean; file_id?: string; filename?: string; message: string };
  const raw = await safeFetch<RawUpload>(
    API_BASE_URL ? `${API_BASE_URL}/upload` : '',
    { method: 'POST', body: formData },
    {
      success: true,
      filename: file.name,
      message: 'Demo mode – image selected locally (no backend connected).',
    }
  );
  return {
    success: raw.success,
    fileId: raw.file_id,
    filename: raw.filename,
    message: raw.message,
  };
}

// ── Analyze ──────────────────────────────────────────────────
export async function analyzeImage(fileId?: string): Promise<AnalyzeResponse> {
  return safeFetch<AnalyzeResponse>(
    API_BASE_URL ? `${API_BASE_URL}/analyze` : '',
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
  // Backend returns snake_case — normalise to camelCase
  type RawRecord = { id: string; filename: string; upload_date: string; status: string; is_demo?: boolean };
  const raw = await safeFetch<RawRecord[]>(
    API_BASE_URL ? `${API_BASE_URL}/history` : '',
    undefined,
    [] // Offline fallback – local demo data will be used in component
  );
  return raw.map((r) => ({
    id: r.id,
    filename: r.filename,
    uploadDate: r.upload_date,
    status: r.status as ScreeningRecord['status'],
    isDemo: r.is_demo ?? false,
  }));
}

