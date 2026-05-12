'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStudySession } from '@/contexts/study-session-context';
import { BrainMascot } from '@/components/brain-mascot';
import { MoodType } from '@/types';
import { Target, Cloud, Sparkles, Zap, ArrowLeft } from 'lucide-react';

const moods = [
  {
    id: 'locked-in' as MoodType,
    icon: Target,
    title: 'Locked In',
    emoji: '🎯',
    description: 'Focused and ready to go deep',
    gradient: 'from-[#00F0FF] to-[#6C5CE7]',
    selectedGlow: '0 0 24px rgba(0, 240, 255, 0.5)',
  },
  {
    id: 'brain-fog' as MoodType,
    icon: Cloud,
    title: 'Brain Fog',
    emoji: '🌫️',
    description: 'Need things explained simply',
    gradient: 'from-[#6C5CE7] to-[#4C3EAD]',
    selectedGlow: '0 0 24px rgba(108, 92, 231, 0.5)',
  },
  {
    id: 'adhd-spiral' as MoodType,
    icon: Sparkles,
    title: 'ADHD Spiral',
    emoji: '🌀',
    description: 'Need bite-sized, varied content',
    gradient: 'from-[#FF79C6] to-[#6C5CE7]',
    selectedGlow: '0 0 24px rgba(255, 121, 198, 0.5)',
  },
  {
    id: 'panic-mode' as MoodType,
    icon: Zap,
    title: 'Panic Mode',
    emoji: '⚡',
    description: 'Exam soon, need high-yield only',
    gradient: 'from-[#FFD166] to-[#FF79C6]',
    selectedGlow: '0 0 24px rgba(255, 209, 102, 0.5)',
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
      router.push('/results');
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D12] relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(108,92,231,0.15) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto">

          {/* Back */}
          <div className="mb-8">
            <Link href="/upload">
              <button className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm">
                <ArrowLeft className="w-4 h-4" />
                Back to notes
              </button>
            </Link>
          </div>

          {/* Header */}
          <div className="flex flex-col items-center text-center mb-12">
            <BrainMascot state="idle" size="md" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-3 tracking-tight">
              How&apos;s your brain today?
            </h1>
            <p className="text-gray-400 text-lg">
              We&apos;ll adapt the content to match your vibe
            </p>
          </div>

          {/* Mood Grid */}
          <div className="grid md:grid-cols-2 gap-5 mb-10">
            {moods.map((mood) => {
              const Icon = mood.icon;
              const isSelected = selectedMood === mood.id;

              return (
                <button
                  key={mood.id}
                  onClick={() => handleMoodSelect(mood.id)}
                  className="card-mood text-left transition-all duration-200"
                  style={isSelected ? { boxShadow: mood.selectedGlow, borderColor: 'rgba(108,92,231,0.6)' } : {}}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${mood.gradient} flex items-center justify-center text-3xl flex-shrink-0`}>
                      {mood.emoji}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {mood.title}
                      </h3>
                      <p className="text-gray-500 text-sm">
                        {mood.description}
                      </p>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                           style={{ background: 'linear-gradient(135deg, #6C5CE7, #00F0FF)' }}>
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Next Button */}
          {selectedMood && (
            <div className="flex justify-center animate-slide-up">
              <button onClick={handleNext} className="btn-primary text-lg px-10 py-4">
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
