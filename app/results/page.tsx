'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStudySession } from '@/contexts/study-session-context';
import { BrainMascot } from '@/components/brain-mascot';
import { TikTokCard } from '@/components/tiktok-card';
import { PanicSheet } from '@/components/panic-sheet';
import { QuizInterface } from '@/components/quiz-interface';
import { TransformMode } from '@/types';
import { Sparkles, Zap, MessageSquare, BookOpen, Loader2 } from 'lucide-react';

const modes = [
  { id: 'simplify' as TransformMode, label: 'Simplify', icon: BookOpen },
  { id: 'tiktok' as TransformMode, label: 'TikTokify', icon: Sparkles },
  { id: 'panic' as TransformMode, label: 'Panic Mode', icon: Zap },
  { id: 'quiz' as TransformMode, label: 'Quiz Me', icon: MessageSquare },
];

export default function ResultsPage() {
  const router = useRouter();
  const { session, updateTransformedContent, setCurrentMode } = useStudySession();
  const [selectedMode, setSelectedMode] = useState<TransformMode>('tiktok');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [tiktokIndex, setTiktokIndex] = useState(0);

  // Redirect if no content
  useEffect(() => {
    if (!session.originalContent) {
      router.push('/upload');
    }
  }, [session.originalContent, router]);

  // Load transformation when mode changes
  useEffect(() => {
    const loadTransformation = async () => {
      // Check if we already have this transformation
      if (session.transformedContent[selectedMode]) {
        return;
      }

      setIsLoading(true);
      setError('');

      try {
        const response = await fetch('/api/transform', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            content: session.originalContent,
            mode: selectedMode,
            mood: session.mood,
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to transform content');
        }

        const data = await response.json();
        updateTransformedContent(selectedMode, data.transformed);
      } catch (err) {
        setError('Failed to transform content. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    if (session.originalContent) {
      loadTransformation();
    }
  }, [selectedMode, session.originalContent, session.mood, session.transformedContent, updateTransformedContent]);

  const handleModeChange = (mode: TransformMode) => {
    setSelectedMode(mode);
    setCurrentMode(mode);
    setTiktokIndex(0); // Reset TikTok card index
  };

  if (!session.originalContent) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <BrainMascot state={isLoading ? 'thinking' : 'excited'} size="sm" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Your Transformed Content
              </h1>
              {session.mood && (
                <p className="text-purple-400 text-sm">
                  Vibe: {session.mood.replace('-', ' ')}
                </p>
              )}
            </div>
          </div>
          <Link href="/chat">
            <button className="btn-secondary flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              AI Tutor
            </button>
          </Link>
        </div>

        {/* Mode Selector */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {modes.map((mode) => {
            const Icon = mode.icon;
            const isSelected = selectedMode === mode.id;

            return (
              <button
                key={mode.id}
                onClick={() => handleModeChange(mode.id)}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-lg font-medium
                  transition-all whitespace-nowrap
                  ${isSelected
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                {mode.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="mb-8">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
              <p className="text-xl text-gray-300">Transforming your content...</p>
              <p className="text-gray-500 text-sm mt-2">This might take a few seconds</p>
            </div>
          ) : error ? (
            <div className="card-glass p-8 text-center">
              <p className="text-red-400 mb-4">{error}</p>
              <button
                onClick={() => handleModeChange(selectedMode)}
                className="btn-primary"
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              {/* TikTok Mode */}
              {selectedMode === 'tiktok' && session.transformedContent.tiktok && (
                <TikTokCard
                  cards={session.transformedContent.tiktok}
                  currentIndex={tiktokIndex}
                  onNext={() => setTiktokIndex(Math.min(tiktokIndex + 1, session.transformedContent.tiktok!.length - 1))}
                  onPrev={() => setTiktokIndex(Math.max(tiktokIndex - 1, 0))}
                />
              )}

              {/* Panic Mode */}
              {selectedMode === 'panic' && session.transformedContent.panic && (
                <PanicSheet data={session.transformedContent.panic} />
              )}

              {/* Simplify Mode */}
              {selectedMode === 'simplify' && session.transformedContent.simplify && (
                <div className="max-w-3xl mx-auto">
                  <div className="card-glass p-8">
                    <div
                      className="prose prose-invert prose-purple max-w-none"
                      dangerouslySetInnerHTML={{
                        __html: session.transformedContent.simplify
                          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                          .replace(/##\s(.*?)(\n|$)/g, '<h2 class="text-2xl font-bold text-white mt-6 mb-4">$1</h2>')
                          .replace(/\n\n/g, '</p><p class="text-gray-300 mb-4">')
                          .replace(/^(.+)$/, '<p class="text-gray-300 mb-4">$1</p>'),
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Quiz Mode */}
              {selectedMode === 'quiz' && session.transformedContent.quiz && (
                <QuizInterface questions={session.transformedContent.quiz} />
              )}
            </>
          )}
        </div>

        {/* Back button */}
        <div className="text-center">
          <Link href="/upload">
            <button className="text-gray-400 hover:text-purple-400 underline">
              ← Upload different content
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
