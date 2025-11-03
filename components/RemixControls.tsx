'use client';

import { Sparkles, Zap, Upload } from 'lucide-react';

interface RemixControlsProps {
  remixStyle: string;
  setRemixStyle: (style: string) => void;
  remixParams: {
    tempo: number;
    intensity: number;
    effectLevel: number;
  };
  setRemixParams: (params: any) => void;
  onRemix: () => void;
  isRemixing: boolean;
  remixProgress: number;
  onNewTrack: () => void;
}

const remixStyles = [
  { id: 'electronic', name: 'Electronic', color: 'neon-blue' },
  { id: 'chill', name: 'Chill', color: 'neon-purple' },
  { id: 'upbeat', name: 'Upbeat', color: 'neon-pink' },
  { id: 'house', name: 'House', color: 'neon-blue' },
  { id: 'dubstep', name: 'Dubstep', color: 'neon-purple' },
  { id: 'ambient', name: 'Ambient', color: 'neon-pink' },
];

export default function RemixControls({
  remixStyle,
  setRemixStyle,
  remixParams,
  setRemixParams,
  onRemix,
  isRemixing,
  remixProgress,
  onNewTrack,
}: RemixControlsProps) {
  return (
    <div className="bg-dark-panel p-6 rounded-lg border border-neon-blue/30 shadow-neon space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center">
          <Zap className="w-6 h-6 mr-2 text-neon-blue" />
          Remix Controls
        </h2>
      </div>

      {/* Remix Style Selection */}
      <div>
        <label className="block text-sm font-semibold mb-3 text-gray-300">
          Remix Style
        </label>
        <div className="grid grid-cols-2 gap-2">
          {remixStyles.map((style) => (
            <button
              key={style.id}
              onClick={() => setRemixStyle(style.id)}
              className={`
                p-3 rounded-lg font-medium transition-all
                ${remixStyle === style.id
                  ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-neon'
                  : 'bg-dark-bg text-gray-400 hover:text-white border border-gray-700 hover:border-neon-blue/50'
                }
              `}
            >
              {style.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tempo Control */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-semibold text-gray-300">Tempo</label>
          <span className="text-sm text-neon-blue font-mono">{remixParams.tempo} BPM</span>
        </div>
        <input
          type="range"
          min="60"
          max="180"
          value={remixParams.tempo}
          onChange={(e) => setRemixParams({ ...remixParams, tempo: parseInt(e.target.value) })}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer
                   [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4
                   [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full
                   [&::-webkit-slider-thumb]:bg-neon-blue [&::-webkit-slider-thumb]:cursor-pointer
                   [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4
                   [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-neon-blue
                   [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
        />
      </div>

      {/* Intensity Control */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-semibold text-gray-300">Intensity</label>
          <span className="text-sm text-neon-purple font-mono">{remixParams.intensity}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={remixParams.intensity}
          onChange={(e) => setRemixParams({ ...remixParams, intensity: parseInt(e.target.value) })}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer
                   [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4
                   [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full
                   [&::-webkit-slider-thumb]:bg-neon-purple [&::-webkit-slider-thumb]:cursor-pointer
                   [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4
                   [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-neon-purple
                   [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
        />
      </div>

      {/* Effect Level Control */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-semibold text-gray-300">Effect Level</label>
          <span className="text-sm text-neon-pink font-mono">{remixParams.effectLevel}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={remixParams.effectLevel}
          onChange={(e) => setRemixParams({ ...remixParams, effectLevel: parseInt(e.target.value) })}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer
                   [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4
                   [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full
                   [&::-webkit-slider-thumb]:bg-neon-pink [&::-webkit-slider-thumb]:cursor-pointer
                   [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4
                   [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-neon-pink
                   [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
        />
      </div>

      {/* Generate Remix Button */}
      <button
        onClick={onRemix}
        disabled={isRemixing}
        className="w-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink
                 text-white py-4 rounded-lg font-bold text-lg
                 hover:shadow-neon transition-all disabled:opacity-50 disabled:cursor-not-allowed
                 flex items-center justify-center space-x-2"
      >
        {isRemixing ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Generating Remix... {remixProgress}%</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>Generate AI Remix</span>
          </>
        )}
      </button>

      {/* Progress Bar */}
      {isRemixing && (
        <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink transition-all duration-300"
            style={{ width: `${remixProgress}%` }}
          />
        </div>
      )}

      {/* Upload New Track Button */}
      <button
        onClick={onNewTrack}
        className="w-full bg-dark-bg border border-gray-700 text-gray-400 py-3 rounded-lg font-semibold
                 hover:border-neon-blue/50 hover:text-white transition-all
                 flex items-center justify-center space-x-2"
      >
        <Upload className="w-4 h-4" />
        <span>Upload New Track</span>
      </button>

      {/* Effects Info */}
      <div className="pt-4 border-t border-gray-700">
        <h3 className="text-sm font-semibold mb-3 text-gray-300">Applied Effects</h3>
        <div className="space-y-2 text-xs text-gray-400">
          <div className="flex items-center justify-between">
            <span>Reverb</span>
            <span className="text-neon-blue">Active</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Delay</span>
            <span className="text-neon-blue">Active</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Filter Sweep</span>
            <span className="text-neon-blue">Active</span>
          </div>
          <div className="flex items-center justify-between">
            <span>EQ Modulation</span>
            <span className="text-neon-blue">Active</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Beat Sync</span>
            <span className="text-neon-blue">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
