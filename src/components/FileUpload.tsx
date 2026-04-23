'use client';

import { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  accept?: string;
  maxSizeMB?: number;
}

export default function FileUpload({
  onFileSelect,
  accept = ".pdf",
  maxSizeMB = 10
}: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (selectedFile: File) => {
    setError(null);
    
    if (accept && !selectedFile.name.toLowerCase().endsWith(accept.toLowerCase())) {
      setError(`Only ${accept} files are allowed.`);
      return;
    }

    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      setError(`File size must be less than ${maxSizeMB}MB.`);
      return;
    }

    setFile(selectedFile);
    onFileSelect(selectedFile);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    onFileSelect(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="file-upload-container">
      <div
        className={`file-drop-zone transition-standard ${isDragging ? 'dragging' : ''} ${file ? 'has-file' : ''} ${error ? 'has-error' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={onFileChange}
          accept={accept}
          style={{ display: 'none' }}
        />

        {!file ? (
          <div className="upload-placeholder">
            <Upload className="upload-icon" size={32} />
            <p className="upload-text">Click or drag CV to upload</p>
            <p className="upload-subtext">PDF only (max {maxSizeMB}MB)</p>
          </div>
        ) : (
          <div className="file-info">
            <div className="file-details">
              <FileText className="file-icon" size={24} />
              <div className="file-meta">
                <p className="file-name">{file.name}</p>
                <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <button type="button" className="remove-btn" onClick={removeFile}>
              <X size={20} />
            </button>
          </div>
        )}
      </div>
      
      {error && <p className="error-message">{error}</p>}

      <style jsx>{`
        .file-drop-zone {
          border: 2px dashed var(--border);
          border-radius: 1rem;
          padding: 3rem 2rem;
          text-align: center;
          cursor: pointer;
          background: rgba(15, 23, 42, 0.4);
          position: relative;
          transition: all 0.3s ease;
        }

        .file-drop-zone:hover {
          border-color: rgba(255, 255, 255, 0.2);
          background: rgba(15, 23, 42, 0.6);
        }

        .file-drop-zone.dragging {
          border-color: var(--primary);
          background: rgba(59, 130, 246, 0.1);
          transform: scale(1.01);
        }

        .file-drop-zone.has-file {
          border-style: solid;
          border-color: var(--success);
          background: rgba(52, 211, 153, 0.05);
        }

        .file-drop-zone.has-error {
          border-color: var(--error);
          background: rgba(248, 113, 113, 0.05);
        }

        .upload-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-muted);
        }

        .upload-icon {
          color: var(--primary);
          margin-bottom: 0.5rem;
          filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.3));
        }

        .upload-text {
          font-weight: 700;
          color: white;
          font-size: 1.125rem;
        }

        .upload-subtext {
          font-size: 0.8125rem;
          opacity: 0.7;
        }

        .file-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          text-align: left;
        }

        .file-details {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .file-icon {
          color: var(--success);
        }

        .file-name {
          font-weight: 600;
          color: white;
          word-break: break-all;
        }

        .file-size {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .remove-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.625rem;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .remove-btn:hover {
          background: rgba(248, 113, 113, 0.1);
          border-color: var(--error);
          color: var(--error);
        }

        .error-message {
          color: var(--error);
          font-size: 0.875rem;
          margin-top: 0.75rem;
          font-weight: 600;
          text-align: center;
        }
      `}</style>
    </div>
  );
}
