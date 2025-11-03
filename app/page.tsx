'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import WaveformVisualizer from '@/components/WaveformVisualizer';
import RemixControls from '@/components/RemixControls';
import AudioPlayer from '@/components/AudioPlayer';
import Header from '@/components/Header';
import { Music2, Sparkles } from 'lucide-react';

export default function Home() {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [remixedUrl, setRemixedUrl] = useState<string>('');
  const [isRemixing, setIsRemixing] = useState(false);
  const [remixProgress, setRemixProgress] = useState(0);
  const [remixStyle, setRemixStyle] = useState('electronic');
  const [remixParams, setRemixParams] = useState({
    tempo: 100,
    intensity: 50,
    effectLevel: 50,
  });

  const handleFileUpload = (file: File) => {
    setAudioFile(file);
    const url = URL.createObjectURL(file);
    setAudioUrl(url);
    setRemixedUrl('');
  };

  const handleRemix = async () => {
    if (!audioFile) return;

    setIsRemixing(true);
    setRemixProgress(0);

    // Simulate remix progress
    const progressInterval = setInterval(() => {
      setRemixProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 300);

    // Simulate remix processing (in real app, this would call an API)
    setTimeout(() => {
      clearInterval(progressInterval);
      setRemixProgress(100);

      // For demo, we'll use the original file as the "remix"
      // In production, this would be the processed audio
      setRemixedUrl(audioUrl);

      setTimeout(() => {
        setIsRemixing(false);
        setRemixProgress(0);
      }, 500);
    }, 3500);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-bg to-dark-panel">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {!audioFile ? (
          <div className="flex flex-col items-center justify-center min-h-[70vh]">
            <div className="text-center mb-8 animate-slide-up">
              <div className="flex items-center justify-center mb-4">
                <Music2 className="w-20 h-20 text-neon-blue" />
              </div>
              <h1 className="text-5xl font-bold mb-4 gradient-text">
                AI Remix Studio
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Upload your track and let AI create an amazing remix automatically
              </p>
            </div>

            <FileUpload onFileUpload={handleFileUpload} />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
              <div className="bg-dark-panel p-6 rounded-lg border border-neon-blue/20 hover:border-neon-blue/40 transition-all">
                <Sparkles className="w-8 h-8 text-neon-blue mb-3" />
                <h3 className="text-lg font-semibold mb-2">Smart Analysis</h3>
                <p className="text-sm text-gray-400">
                  AI analyzes tempo, key, beat structure, and frequency spectrum
                </p>
              </div>

              <div className="bg-dark-panel p-6 rounded-lg border border-neon-purple/20 hover:border-neon-purple/40 transition-all">
                <Sparkles className="w-8 h-8 text-neon-purple mb-3" />
                <h3 className="text-lg font-semibold mb-2">Dynamic Effects</h3>
                <p className="text-sm text-gray-400">
                  Applies reverb, delay, filters, and EQ in sync with the beat
                </p>
              </div>

              <div className="bg-dark-panel p-6 rounded-lg border border-neon-pink/20 hover:border-neon-pink/40 transition-all">
                <Sparkles className="w-8 h-8 text-neon-pink mb-3" />
                <h3 className="text-lg font-semibold mb-2">Professional Sound</h3>
                <p className="text-sm text-gray-400">
                  Creates natural, DJ-quality remixes with seamless transitions
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel - Waveform and Player */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-dark-panel p-6 rounded-lg border border-neon-blue/30 shadow-neon">
                <h2 className="text-2xl font-bold mb-4 flex items-center">
                  <Music2 className="w-6 h-6 mr-2 text-neon-blue" />
                  Original Track
                </h2>
                <WaveformVisualizer audioUrl={audioUrl} />
                <AudioPlayer audioUrl={audioUrl} label="Original" />
              </div>

              {remixedUrl && (
                <div className="bg-dark-panel p-6 rounded-lg border border-neon-purple/30 shadow-neon-purple animate-slide-up">
                  <h2 className="text-2xl font-bold mb-4 flex items-center">
                    <Sparkles className="w-6 h-6 mr-2 text-neon-purple" />
                    AI Remix
                  </h2>
                  <WaveformVisualizer audioUrl={remixedUrl} isRemix />
                  <AudioPlayer audioUrl={remixedUrl} label="Remix" />

                  <div className="mt-6 flex gap-4">
                    <button className="flex-1 bg-gradient-to-r from-neon-blue to-neon-purple text-white px-6 py-3 rounded-lg font-semibold hover:shadow-neon transition-all">
                      Download Remix
                    </button>
                    <button className="flex-1 bg-dark-bg border border-neon-blue text-neon-blue px-6 py-3 rounded-lg font-semibold hover:bg-neon-blue/10 transition-all">
                      Share
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Panel - Controls */}
            <div className="lg:col-span-1">
              <RemixControls
                remixStyle={remixStyle}
                setRemixStyle={setRemixStyle}
                remixParams={remixParams}
                setRemixParams={setRemixParams}
                onRemix={handleRemix}
                isRemixing={isRemixing}
                remixProgress={remixProgress}
                onNewTrack={() => {
                  setAudioFile(null);
                  setAudioUrl('');
                  setRemixedUrl('');
                }}
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
