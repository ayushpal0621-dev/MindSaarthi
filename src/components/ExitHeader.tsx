import React from 'react';

interface ExitHeaderProps {
  onNavigate?: (page: string) => void;
}

export function ExitHeader({ onNavigate }: ExitHeaderProps) {
  const handleExitClick = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="absolute top-4 left-4 z-50 flex items-center gap-4">
      {/* Exit Button */}
      <button
        type="button"
        onClick={handleExitClick}
        className="px-6 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white font-medium rounded-full transition-all hover:shadow-lg active:scale-95"
        aria-label="Exit to dashboard"
      >
        Exit
      </button>
    </div>
  );
}

export default ExitHeader;
