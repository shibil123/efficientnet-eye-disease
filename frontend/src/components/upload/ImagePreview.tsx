import { X, Image as ImageIcon } from 'lucide-react';
import { formatFileSize } from '../../services/uploadService';

interface ImagePreviewProps {
  preview: string;
  filename: string;
  fileSize: number;
  width?: number;
  height?: number;
  onRemove: () => void;
}

export default function ImagePreview({
  preview,
  filename,
  fileSize,
  width,
  height,
  onRemove,
}: ImagePreviewProps) {
  return (
    <div className="rounded-2xl border border-teal-100 bg-teal-50/30 overflow-hidden">
      {/* Image */}
      <div className="relative group">
        <img
          src={preview}
          alt="Selected retinal fundus image preview"
          className="w-full max-h-72 object-contain bg-navy-950"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
          <button
            id="remove-image-btn"
            onClick={onRemove}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200
                       p-3 rounded-full bg-red-500 text-white shadow-lg hover:bg-red-600"
            aria-label="Remove selected image"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* File info */}
      <div className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center flex-shrink-0">
            <ImageIcon size={18} className="text-teal-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-navy-800 truncate">{filename}</p>
            <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-500">
              <span>{formatFileSize(fileSize)}</span>
              {width && height && (
                <>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span>{width} × {height} px</span>
                </>
              )}
            </div>
          </div>
          <button
            id="remove-image-x-btn"
            onClick={onRemove}
            className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
            aria-label="Remove image"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
