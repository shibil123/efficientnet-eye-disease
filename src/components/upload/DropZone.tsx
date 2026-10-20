import { useRef, useState, useCallback } from 'react';
import { Upload, Image as ImageIcon, AlertCircle } from 'lucide-react';
import {
  validateImageFile,
  ACCEPTED_TYPES,
  MAX_FILE_SIZE_MB,
} from '../../services/uploadService';

interface DropZoneProps {
  onFileSelected: (file: File) => void;
}

export default function DropZone({ onFileSelected }: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback(
    (file: File) => {
      setError(null);
      const result = validateImageFile(file);
      if (!result.valid) {
        setError(result.error ?? 'Invalid file');
        return;
      }
      onFileSelected(file);
    },
    [onFileSelected]
  );

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    // Reset input so same file can be re-selected
    e.target.value = '';
  };

  return (
    <div className="space-y-3">
      <div
        id="upload-dropzone"
        className={`upload-zone ${isDragging ? 'upload-zone-active' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        aria-label="Upload retinal fundus image"
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_TYPES.join(',')}
          onChange={handleChange}
          className="hidden"
          id="file-input"
          aria-label="File input"
        />

        <div className="flex flex-col items-center gap-4">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300
            ${isDragging ? 'bg-teal-500 scale-110' : 'bg-teal-50'}`}>
            {isDragging ? (
              <Upload size={28} className="text-white" />
            ) : (
              <ImageIcon size={28} className="text-teal-500" />
            )}
          </div>

          <div>
            <p className="text-navy-800 font-semibold text-lg mb-1">
              {isDragging ? 'Drop your image here' : 'Drag & Drop your retinal image'}
            </p>
            <p className="text-gray-400 text-sm">
              or{' '}
              <span className="text-teal-600 font-semibold hover:underline cursor-pointer">
                browse files
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {['JPG', 'JPEG', 'PNG'].map((fmt) => (
              <span
                key={fmt}
                className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-500"
              >
                {fmt}
              </span>
            ))}
            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-500">
              Max {MAX_FILE_SIZE_MB} MB
            </span>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700">
          <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      <p className="text-xs text-gray-400 text-center">
        Please upload a{' '}
        <strong className="text-navy-600">retinal fundus photograph</strong>.
        Other image types (selfies, screenshots) will not produce valid results.
      </p>
    </div>
  );
}
