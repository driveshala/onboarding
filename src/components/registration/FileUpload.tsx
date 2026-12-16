import React, { useRef, useState, useEffect } from 'react';
import { UploadCloud, X, File as FileIcon, CheckCircle2 } from 'lucide-react';

interface FileUploadProps {
  label: string;
  required?: boolean;
  accept: string;
  maxSizeMB: number;
  value: File | null;
  onChange: (file: File) => void;
  onRemove: () => void;
}

export default function FileUpload({
  label,
  required,
  accept,
  maxSizeMB,
  value,
  onChange,
  onRemove,
}: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    let revoked = false;
    let url: string | null = null;
    if (value && value.type.startsWith('image/')) {
      url = URL.createObjectURL(value);
    }
    const timer = setTimeout(() => {
      if (!revoked) setPreviewUrl(url);
    }, 0);
    return () => {
      revoked = true;
      clearTimeout(timer);
      if (url) URL.revokeObjectURL(url);
    };
  }, [value]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateAndAddFile = (file: File) => {
    setError(null);
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File size must be less than ${maxSizeMB}MB`);
      return;
    }
    onChange(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (accept) {
        const acceptedTypes = accept.split(',').map(t => t.trim().toLowerCase());
        const fileExt = '.' + file.name.split('.').pop()?.toLowerCase();
        const matchesType = acceptedTypes.some(t => 
          t === fileExt || t === file.type || 
          (t.endsWith('/*') && file.type.startsWith(t.replace('/*', '/')))
        );
        if (!matchesType) {
          setError(`File type must be one of: ${accept}`);
          return;
        }
      }
      validateAndAddFile(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndAddFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full mb-4">
      <label className="block text-sm font-bold text-brand-dark uppercase tracking-wider mb-2">
        {label} {required && <span className="text-[#0A0A0A]">*</span>}
      </label>

      {!value ? (
        <div
          className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl transition-colors cursor-pointer ${
            dragActive
              ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA]/10'
              : error
              ? 'border-[#0A0A0A] bg-[#0A0A0A]/[0.05]'
              : 'border-gray-300 hover:border-[#0A0A0A] bg-gray-50 hover:bg-gray-100'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="hidden"
            onChange={handleChange}
          />
          <UploadCloud className={`w-10 h-10 mb-3 ${dragActive ? 'text-[#0A0A0A]' : 'text-gray-400'}`} />
          <p className="text-sm text-gray-600 mb-1">
            <span className="font-semibold text-brand-dark">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500">
            {accept.split(',').join(', ')} (Max {maxSizeMB}MB)
          </p>
          {error && <p className="text-sm text-[#0A0A0A] mt-2 font-medium">{error}</p>}
        </div>
      ) : (
        <div className="flex items-center justify-between p-4 border border-[#0A0A0A]/20 bg-[#0A0A0A]/[0.06] rounded-xl relative overflow-hidden">
          {/* Progress bar visual simulation */}
          <div className="absolute bottom-0 left-0 h-1 bg-[#0A0A0A] text-[#FAFAFA] w-full" />
          
          <div className="flex items-center gap-4">
            {value.type.startsWith('image/') && previewUrl ? (
              <img
                src={previewUrl}
                alt="Preview"
                className="w-12 h-12 rounded object-cover border border-gray-200"
              />
            ) : (
              <div className="w-12 h-12 bg-white rounded flex items-center justify-center border border-gray-200">
                <FileIcon className="text-brand-dark w-6 h-6" />
              </div>
            )}
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-brand-dark truncate max-w-[200px] sm:max-w-xs">
                {value.name}
              </span>
              <span className="text-xs text-gray-500 flex items-center gap-1">
                {(value.size / 1024 / 1024).toFixed(2)} MB
                <CheckCircle2 className="w-3 h-3 text-[#0A0A0A] ml-1" />
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (inputRef.current) inputRef.current.value = '';
              onRemove();
            }}
            className="p-2 text-gray-500 hover:text-[#0A0A0A] hover:bg-[#0A0A0A]/[0.05] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
