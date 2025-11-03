import { Music2 } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-neon-blue/20 bg-dark-panel/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Music2 className="w-8 h-8 text-neon-blue" />
          <h1 className="text-2xl font-bold gradient-text">AI Remix Studio</h1>
        </div>
        <div className="text-sm text-gray-400">
          Powered by AI Audio Engine
        </div>
      </div>
    </header>
  );
}
