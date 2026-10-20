// ============================================================
// RetinaAI – Shared TypeScript Types
// ============================================================

export type ScreeningStatus = 'pending' | 'completed' | 'error' | 'demo';

export interface ScreeningRecord {
  id: string;
  filename: string;
  uploadDate: string;
  status: ScreeningStatus;
  drPrediction?: string;
  glaucomaPrediction?: string;
  drConfidence?: number;
  glaucomaConfidence?: number;
  imageUrl?: string;
  isDemo?: boolean;
}

export interface DashboardStats {
  totalUploaded: number;
  awaitingAnalysis: number;
  completedAnalyses: number;
  demoNote?: string;
}

export interface UploadedFile {
  file: File;
  preview: string;
  width?: number;
  height?: number;
}

export interface AnalysisResult {
  status: 'pending_model' | 'completed' | 'error';
  imageUrl: string;
  filename: string;
  timestamp: string;
  drPrediction?: string;
  glaucomaPrediction?: string;
  drConfidence?: number;
  glaucomaConfidence?: number;
  imageQuality?: 'good' | 'fair' | 'poor';
  message?: string;
}

export interface ApiHealthResponse {
  status: 'ok' | 'error';
  message: string;
  modelAvailable: boolean;
}

export interface UploadResponse {
  success: boolean;
  fileId?: string;
  filename?: string;
  message: string;
}

export interface AnalyzeResponse {
  success: boolean;
  status: 'pending_model' | 'completed' | 'error';
  message: string;
  result?: Omit<AnalysisResult, 'imageUrl' | 'filename' | 'timestamp'>;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  fill?: string;
}

export interface ActivityDataPoint {
  month: string;
  uploads: number;
  analyses: number;
}
