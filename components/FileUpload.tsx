'use client';

import { useRef, useState } from 'react';
import { Upload, File } from 'lucide-react';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
}

export default function FileUpload({ onFileUpload }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const audioFile = files.find(file =>
      file.type.startsWith('audio/') ||
      file.name.endsWith('.mp3') ||
      file.name.endsWith('.wav')
    );

    if (audioFile) {
      onFileUpload(audioFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  return (
    <div
      className={`
        relative w-full max-w-2xl p-12 rounded-2xl border-2 border-dashed
        transition-all duration-300 cursor-pointer
        ${isDragging
          ? 'border-neon-blue bg-neon-blue/10 shadow-neon'
          : 'border-gray-600 hover:border-neon-blue/50 bg-dark-panel'
        }
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*,.mp3,.wav"
        onChange={handleFileSelect}
        className="hidden"
      />

      <div className="flex flex-col items-center justify-center space-y-4">
        <div className={`
          p-6 rounded-full transition-all duration-300
          ${isDragging ? 'bg-neon-blue/20 shadow-neon' : 'bg-dark-bg'}
        `}>
          <Upload className={`w-12 h-12 ${isDragging ? 'text-neon-blue' : 'text-gray-400'}`} />
        </div>

        <div className="text-center">
          <p className="text-xl font-semibold mb-2">
            {isDragging ? 'Drop your audio file here' : 'Upload Audio File'}
          </p>
          <p className="text-gray-400 text-sm">
            Drag & drop or click to browse • MP3, WAV supported
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs text-gray-500">
          <File className="w-4 h-4" />
          <span>Maximum file size: 50MB</span>
        </div>
      </div>
    </div>
  );
}
