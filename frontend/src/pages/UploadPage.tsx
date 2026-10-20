import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Brain,
  FileText,
  Info,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import DropZone from '../components/upload/DropZone';
import ImagePreview from '../components/upload/ImagePreview';
import ProgressBar from '../components/upload/ProgressBar';
import Disclaimer from '../components/common/Disclaimer';
import LoadingSpinner from '../components/common/LoadingSpinner';
import {
  createObjectURL,
  revokeObjectURL,
  getImageDimensions,
} from '../services/uploadService';
import { uploadImage } from '../services/api';
import { saveToLocalStorage } from '../utils/helpers';

type UploadState = 'idle' | 'uploading' | 'success' | 'error';

export default function UploadPage() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);
  const [uploadState, setUploadState] = useState<UploadState>('idle');
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [uploadedFileId, setUploadedFileId] = useState<string | null>(null);

  // Cleanup object URL on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileSelected = useCallback(async (file: File) => {
    if (previewUrl) revokeObjectURL(previewUrl);
    const url = createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(url);
    setUploadState('idle');
    setErrorMsg(null);
    setProgress(0);

    try {
      const dims = await getImageDimensions(url);
      setDimensions(dims);
    } catch {
      setDimensions(null);
    }
  }, [previewUrl]);

  const handleRemove = () => {
    if (previewUrl) revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setDimensions(null);
    setUploadState('idle');
    setErrorMsg(null);
    setProgress(0);
    setUploadedFileId(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setUploadState('uploading');
    setErrorMsg(null);

    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 85) { clearInterval(interval); return 85; }
        return p + 15;
      });
    }, 200);

    try {
      const response = await uploadImage(selectedFile);
      clearInterval(interval);
      setProgress(100);

      if (response.success) {
        setUploadedFileId(response.fileId ?? null);
        setUploadState('success');

        // Persist upload metadata (non-sensitive)
        saveToLocalStorage('last_upload', {
          filename: selectedFile.name,
          fileId: response.fileId,
          timestamp: new Date().toISOString(),
        });

        // Navigate to results after short delay
        setTimeout(() => navigate('/results'), 1200);
      } else {
        throw new Error(response.message);
      }
    } catch (err) {
      clearInterval(interval);
      setProgress(0);
      setUploadState('error');
      setErrorMsg(
        err instanceof Error ? err.message : 'Upload failed. Please try again.'
      );
    }
  };

  const handleReset = () => {
    handleRemove();
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Page header */}
        <div>
          <h1 className="section-title">Image Upload & Screening</h1>
          <p className="section-subtitle">
            Upload a retinal fundus photograph to begin the screening process.
          </p>
        </div>

        <Disclaimer compact />

        {/* Instructions card */}
        <div className="card p-5 bg-blue-50 border border-blue-100">
          <div className="flex items-start gap-3">
            <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-blue-800 mb-1">
                Image Requirements
              </p>
              <ul className="text-xs text-blue-700 space-y-1 list-disc list-inside">
                <li>Must be a <strong>retinal fundus photograph</strong> (not a regular photo)</li>
                <li>Accepted formats: JPG, JPEG, PNG</li>
                <li>Maximum file size: 10 MB</li>
                <li>Recommended resolution: 1024×1024 px or higher</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Upload / Preview */}
        <div className="card">
          {!selectedFile ? (
            <DropZone onFileSelected={handleFileSelected} />
          ) : (
            <div className="space-y-5">
              <ImagePreview
                preview={previewUrl!}
                filename={selectedFile.name}
                fileSize={selectedFile.size}
                width={dimensions?.width}
                height={dimensions?.height}
                onRemove={handleRemove}
              />

              {/* Progress bar */}
              {uploadState === 'uploading' && (
                <div className="space-y-3">
                  <ProgressBar progress={progress} label="Uploading image..." />
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <LoadingSpinner size="sm" />
                    <span>Sending image to server...</span>
                  </div>
                </div>
              )}

              {/* Success */}
              {uploadState === 'success' && (
                <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <CheckCircle2 size={20} className="text-emerald-500 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-800">
                      Image uploaded successfully!
                    </p>
                    <p className="text-xs text-emerald-600 mt-0.5">
                      Redirecting to results page...
                    </p>
                  </div>
                </div>
              )}

              {/* Error */}
              {uploadState === 'error' && (
                <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-800">Upload failed</p>
                    <p className="text-xs text-red-600 mt-0.5">{errorMsg}</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              {uploadState !== 'uploading' && uploadState !== 'success' && (
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    id="analyze-image-btn"
                    onClick={handleAnalyze}
                    className="btn-primary flex-1 justify-center"
                  >
                    <Brain size={18} />
                    Analyze Image
                  </button>
                  <button
                    id="view-results-btn"
                    onClick={() => navigate('/results')}
                    className="btn-secondary flex-1 justify-center"
                  >
                    <FileText size={18} />
                    View Results Layout
                  </button>
                  <button
                    id="reset-upload-btn"
                    onClick={handleReset}
                    className="btn-ghost text-sm px-4"
                    aria-label="Reset upload"
                  >
                    <RotateCcw size={16} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Pending model notice */}
        <div className="card p-5 border border-amber-100 bg-amber-50/50">
          <div className="flex items-start gap-3">
            <Brain size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800 mb-1">
                AI Model Integration Pending
              </p>
              <p className="text-xs text-amber-700 leading-relaxed">
                The EfficientNet model has not yet been trained and integrated.
                The image has been selected successfully, but{' '}
                <strong>no diagnostic prediction has been generated</strong>.
                Predictions will be available after model training and FastAPI integration are complete.
              </p>
            </div>
          </div>
        </div>

        {/* Upload ID (if available) */}
        {uploadedFileId && (
          <p className="text-xs text-gray-400 text-center">
            Upload reference: <span className="font-mono text-navy-600">{uploadedFileId}</span>
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}
