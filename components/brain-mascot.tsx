'use client';

interface BrainMascotProps {
  state?: 'idle' | 'thinking' | 'excited';
  size?: 'sm' | 'md' | 'lg';
}

export function BrainMascot({ state = 'idle', size = 'md' }: BrainMascotProps) {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  };

  const animationClasses = {
    idle: 'animate-float',
    thinking: 'animate-pulse-glow',
    excited: 'animate-bounce',
  };

  return (
    <div className={`${sizeClasses[size]} ${animationClasses[state]} relative`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Brain shape */}
        <path
          d="M50 10C35 10 25 20 25 35C25 40 27 44 30 47C28 50 27 54 27 58C27 65 32 71 39 73C40 78 44 82 50 82C56 82 60 78 61 73C68 71 73 65 73 58C73 54 72 50 70 47C73 44 75 40 75 35C75 20 65 10 50 10Z"
          fill="url(#brain-gradient)"
          className="drop-shadow-lg"
        />

        {/* Brain details */}
        <path
          d="M40 30C40 28 38 26 36 26C34 26 32 28 32 30C32 32 34 34 36 34C38 34 40 32 40 30Z"
          fill="#A78BFA"
          opacity="0.6"
        />
        <path
          d="M68 30C68 28 66 26 64 26C62 26 60 28 60 30C60 32 62 34 64 34C66 34 68 32 68 30Z"
          fill="#A78BFA"
          opacity="0.6"
        />

        {/* Cute face */}
        <circle cx="40" cy="50" r="3" fill="#1F2937" />
        <circle cx="60" cy="50" r="3" fill="#1F2937" />

        {state === 'thinking' && (
          <>
            <ellipse cx="40" cy="50" rx="2" ry="3" fill="#1F2937" />
            <ellipse cx="60" cy="50" rx="2" ry="3" fill="#1F2937" />
          </>
        )}

        {state === 'excited' ? (
          <path
            d="M45 60C45 60 47.5 65 50 65C52.5 65 55 60 55 60"
            stroke="#1F2937"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d="M45 60C45 60 47.5 62 50 62C52.5 62 55 60 55 60"
            stroke="#1F2937"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Gradient definition */}
        <defs>
          <linearGradient id="brain-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="50%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
      </svg>

      {state === 'thinking' && (
        <div className="absolute -top-2 -right-2 flex gap-1">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      )}
    </div>
  );
}
