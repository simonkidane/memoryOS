'use client';

import { useId } from 'react';

interface BrainMascotProps {
  state?: 'idle' | 'thinking' | 'excited';
  size?: 'sm' | 'md' | 'lg';
}

export function BrainMascot({ state = 'idle', size = 'md' }: BrainMascotProps) {
  const uid = useId().replace(/:/g, '');
  const brainFillId = `brainFill-${uid}`;
  const eyeFillId   = `eyeFill-${uid}`;
  const shadowId    = `softShadow-${uid}`;

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-36 h-36',
    lg: 'w-64 h-64',
  };

  return (
    <div className={`${sizeClasses[size]} relative`}>
      <svg viewBox="0 0 512 512" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id={brainFillId} cx="45%" cy="30%" r="75%">
            <stop offset="0%"   stopColor="#F6E9FF" />
            <stop offset="55%"  stopColor="#DAB8FF" />
            <stop offset="100%" stopColor="#B985FF" />
          </radialGradient>
          <linearGradient id={eyeFillId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#3F2572" />
            <stop offset="100%" stopColor="#251342" />
          </linearGradient>
          <filter id={shadowId} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#B783FF" floodOpacity="0.25" />
          </filter>
        </defs>

        <g filter={`url(#${shadowId})`}>
          <path
            d="M124 319
               C80 318 51 288 51 249
               C51 212 75 181 110 171
               C110 128 145 94 189 96
               C204 61 239 43 278 52
               C310 33 356 45 384 80
               C404 78 435 91 455 119
               C476 149 478 186 463 213
               C496 226 512 257 505 292
               C498 329 469 349 432 349
               C424 389 389 417 348 417
               C319 417 294 406 278 388
               C261 407 235 417 205 417
               C163 417 128 389 119 350
               C88 346 65 324 59 293"
            fill={`url(#${brainFillId})`}
            stroke="#9B6EF3"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M256 82 C256 118 256 142 256 164 C256 184 276 188 270 218" stroke="#A978F1" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M115 171 C117 135 148 112 188 119" stroke="#F7EFFF" strokeWidth="9" strokeLinecap="round" opacity="0.45" fill="none" />
          <path d="M313 113 C330 117 344 127 353 143" stroke="white" strokeWidth="9" strokeLinecap="round" opacity="0.75" fill="none" />
          <path d="M366 164 C371 167 374 172 376 177" stroke="white" strokeWidth="8" strokeLinecap="round" opacity="0.75" fill="none" />
          <path d="M185 203 Q198 196 211 203" stroke="#8F61EF" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M305 203 Q319 197 333 204" stroke="#8F61EF" strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="199" cy="257" rx="27" ry="42" fill={`url(#${eyeFillId})`} />
          <ellipse cx="316" cy="257" rx="27" ry="42" fill={`url(#${eyeFillId})`} />
          <ellipse cx="188" cy="242" rx="12" ry="17" fill="white" transform="rotate(35 188 242)" />
          <ellipse cx="305" cy="242" rx="12" ry="17" fill="white" transform="rotate(35 305 242)" />
          <circle cx="204" cy="281" r="7" fill="white" />
          <circle cx="321" cy="281" r="7" fill="white" />
          <ellipse cx="164" cy="302" rx="31" ry="22" fill="#FFA3D2" opacity="0.75" />
          <ellipse cx="357" cy="302" rx="31" ry="22" fill="#FFA3D2" opacity="0.75" />
          <path d="M238 292 C249 304 264 304 274 292 C279 317 267 334 256 334 C245 334 233 317 238 292Z" fill="#2B174E" />
          <ellipse cx="256" cy="317" rx="17" ry="10" fill="#FF69B4" />
          <path d="M422 50 L435 86 L470 101 L435 116 L422 152 L409 116 L374 101 L409 86 Z" fill="#A875FF" />
          <path d="M68 387 L77 409 L100 418 L77 427 L68 449 L59 427 L36 418 L59 409 Z" fill="#A875FF" />
        </g>
      </svg>
    </div>
  );
}
