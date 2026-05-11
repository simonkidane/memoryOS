'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStudySession } from '@/contexts/study-session-context';
import { BrainMascot } from '@/components/brain-mascot';
import { MoodType } from '@/types';
import { Target, Cloud, Sparkles, Zap } from 'lucide-react';

const moods = [
  {
    id: 'locked-in' as MoodType,
    icon: Target,
    title: 'Locked In',
    emoji: '🎯',
    description: 'Focused and ready to go deep',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'brain-fog' as MoodType,
    icon: Cloud,
    title: 'Brain Fog',
    emoji: '🌫️',
    description: 'Need things explained simply',
    color: 'from-gray-500 to-slate-500',
  },
  {
    id: 'adhd-spiral' as MoodType,
    icon: Sparkles,
    title: 'ADHD Spiral',
    emoji: '🌀',
    description: 'Need bite-sized, varied content',
    color: 'from-pink-500 to-purple-500',
  },
  {
    id: 'panic-mode' as MoodType,
    icon: Zap,
    title: 'Panic Mode',
    emoji: '⚡',
    description: 'Exam soon, need high-yield only',
    color: 'from-red-500 to-orange-500',
  },
];

export default function MoodCheckPage() {
  const router = useRouter();
  const { setMood } = useStudySession();
  const [selectedMood, setSelectedMood] = useState<MoodType>(null);

  const handleMoodSelect = (moodId: MoodType) => {
    setSelectedMood(moodId);
  };

  const handleNext = () => {
    if (selectedMood) {
      setMood(selectedMood);
      router.push('/upload');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <BrainMascot state="idle" size="md" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-4">
              How&apos;s your brain today?
            </h1>
            <p className="text-xl text-gray-300">
              We&apos;ll adapt the content to match your vibe
            </p>
          </div>

          {/* Mood Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {moods.map((mood) => {
              const Icon = mood.icon;
              const isSelected = selectedMood === mood.id;

              return (
                <button
                  key={mood.id}
                  onClick={() => handleMoodSelect(mood.id)}
                  className={`
                    card-mood text-left transition-all duration-200
                    ${isSelected ? 'ring-2 ring-purple-500 scale-105' : ''}
                  `}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${mood.color} flex items-center justify-center text-3xl flex-shrink-0`}>
                      {mood.emoji}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {mood.title}
                      </h3>
                      <p className="text-gray-400">
                        {mood.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Next Button */}
          {selectedMood && (
            <div className="flex justify-center animate-slide-up">
              <button
                onClick={handleNext}
                className="btn-primary text-lg"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
