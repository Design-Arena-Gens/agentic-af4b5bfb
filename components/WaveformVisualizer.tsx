'use client';

import { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';

interface WaveformVisualizerProps {
  audioUrl: string;
  isRemix?: boolean;
}

export default function WaveformVisualizer({ audioUrl, isRemix = false }: WaveformVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wavesurferRef = useRef<WaveSurfer | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!containerRef.current || !audioUrl) return;

    // Create waveform
    const wavesurfer = WaveSurfer.create({
      container: containerRef.current,
      waveColor: isRemix ? '#B24BF3' : '#00D9FF',
      progressColor: isRemix ? '#FF006E' : '#0099FF',
      cursorColor: '#ffffff',
      barWidth: 2,
      barGap: 1,
      barRadius: 3,
      height: 128,
      normalize: true,
      backend: 'WebAudio',
    });

    wavesurferRef.current = wavesurfer;

    wavesurfer.on('ready', () => {
      setIsLoading(false);
    });

    wavesurfer.load(audioUrl);

    return () => {
      wavesurfer.destroy();
    };
  }, [audioUrl, isRemix]);

  return (
    <div className="relative">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-dark-bg/50 rounded-lg">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-neon-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-neon-purple rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-neon-pink rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      )}
      <div
        ref={containerRef}
        className="w-full rounded-lg overflow-hidden bg-dark-bg/50"
      />
    </div>
  );
}
