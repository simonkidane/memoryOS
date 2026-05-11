'use client';

import { TikTokCard as TikTokCardType } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TikTokCardProps {
  cards: TikTokCardType[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
}

export function TikTokCard({ cards, currentIndex, onNext, onPrev }: TikTokCardProps) {
  const card = cards[currentIndex];

  if (!card) return null;

  return (
    <div className="max-w-md mx-auto">
      <div className="card-glass p-8 relative overflow-hidden">
        {/* Card gradient background */}
        <div className={`absolute inset-0 opacity-10 ${
          currentIndex % 3 === 0 ? 'gradient-primary' :
          currentIndex % 3 === 1 ? 'gradient-electric' :
          'gradient-purple-dark'
        }`} />

        {/* Content */}
        <div className="relative z-10">
          {/* Card counter */}
          <div className="text-center mb-6">
            <span className="text-purple-400 font-medium">
              {card.cardNumber} / {cards.length}
            </span>
          </div>

          {/* Emoji */}
          <div className="text-6xl text-center mb-6">
            {card.emoji}
          </div>

          {/* Hook */}
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            {card.hook}
          </h3>

          {/* Explanation */}
          <p className="text-lg text-gray-300 text-center leading-relaxed">
            {card.explanation}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-5 h-5 inline mr-1" />
          Previous
        </button>

        <div className="flex gap-2">
          {cards.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-8 bg-purple-500'
                  : 'w-2 bg-gray-600'
              }`}
            />
          ))}
        </div>

        <button
          onClick={onNext}
          disabled={currentIndex === cards.length - 1}
          className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next
          <ChevronRight className="w-5 h-5 inline ml-1" />
        </button>
      </div>

      {/* Swipe instruction */}
      <p className="text-center text-gray-500 text-sm mt-4">
        Use arrow keys or buttons to navigate
      </p>
    </div>
  );
}
