'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStudySession } from '@/contexts/study-session-context';
import { BrainMascot } from '@/components/brain-mascot';
import { TikTokCard } from '@/components/tiktok-card';
import { PanicSheet } from '@/components/panic-sheet';
import { QuizInterface, QuizResult } from '@/components/quiz-interface';
import {
  TransformMode,
  TikTokCard as TikTokCardData,
  PanicSheet as PanicSheetData,
  QuizQuestion,
} from '@/types';
import {
  addConcept,
  getDueConcepts,
  getDueCountByFormat,
  DueCountByFormat,
  recordReview,
  generateConceptId,
  isContentModeProcessed,
  markContentModeProcessed,
} from '@/lib/spacedRepetition';
import { ReviewSession } from '@/components/review-session';
import { Sparkles, Zap, MessageSquare, BookOpen, Loader2, Brain } from 'lucide-react';

function extractAndAddConcepts(mode: TransformMode, transformed: unknown): void {
  if (mode === 'tiktok') {
    (transformed as TikTokCardData[]).forEach(card => {
      addConcept({
        id: generateConceptId(card.hook),
        content: `${card.hook} — ${card.explanation}`,
        format: 'tiktok',
        payload: card,
      });
    });
  } else if (mode === 'panic') {
    const panic = transformed as PanicSheetData;
    panic.highYield.forEach(item =>
      addConcept({ id: generateConceptId(item), content: item, format: 'panic', payload: item })
    );
    panic.keyTerms.forEach(({ term, definition }) => {
      const text = `${term}: ${definition}`;
      addConcept({ id: generateConceptId(term), content: text, format: 'panic', payload: text });
    });
  } else if (mode === 'simplify') {
    (transformed as string)
      .split(/\n\n+/)
      .filter(Boolean)
      .slice(0, 6)
      .forEach(chunk => {
        const clean = chunk.replace(/^##\s+/, '').trim();
        if (clean.length >= 30) {
          addConcept({ id: generateConceptId(clean), content: clean, format: 'simplify', payload: clean });
        }
      });
  } else if (mode === 'quiz') {
    (transformed as QuizQuestion[]).forEach(q =>
      addConcept({ id: generateConceptId(q.question), content: q.question, format: 'quiz', payload: q })
    );
  }
}

const modes = [
  { id: 'simplify' as TransformMode, label: 'Simplify It', icon: BookOpen, color: '#6C5CE7' },
  { id: 'tiktok' as TransformMode, label: 'TikTokify', icon: Sparkles, color: '#00F0FF' },
  { id: 'panic' as TransformMode, label: 'Panic Cram', icon: Zap, color: '#FF79C6' },
  { id: 'quiz' as TransformMode, label: 'Quiz Me', icon: MessageSquare, color: '#FFD166' },
];

export default function ResultsPage() {
  const router = useRouter();
  const { session, updateTransformedContent, setCurrentMode } = useStudySession();
  const [selectedMode, setSelectedMode] = useState<TransformMode>('tiktok');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [tiktokIndex, setTiktokIndex] = useState(0);
  const [dueCounts, setDueCounts] = useState<DueCountByFormat | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [reviewConcepts, setReviewConcepts] = useState<ReturnType<typeof getDueConcepts>>([]);

  const refreshDueCount = useCallback(() => {
    setDueCounts(getDueCountByFormat());
  }, []);

  const handleStartReview = () => {
    setReviewConcepts(getDueConcepts());
    setShowReview(true);
  };

  const handleReviewClose = () => {
    setShowReview(false);
    refreshDueCount();
  };

  const handleQuizComplete = useCallback(
    (results: QuizResult[]) => {
      const questions = session.transformedContent.quiz;
      if (!questions) return;
      results.forEach(({ questionIndex, correct }) => {
        const question = questions[questionIndex];
        if (question) {
          recordReview(generateConceptId(question.question), correct ? 4 : 1);
        }
      });
      refreshDueCount();
    },
    [session.transformedContent.quiz, refreshDueCount]
  );

  useEffect(() => {
    if (!session.originalContent) {
      router.push('/upload');
    }
  }, [session.originalContent, router]);

  useEffect(() => {
    refreshDueCount();
  }, [refreshDueCount]);

  useEffect(() => {
    const loadTransformation = async () => {
      if (session.transformedContent[selectedMode]) return;

      setIsLoading(true);
      setError('');

      try {
        const response = await fetch('/api/transform', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: session.originalContent,
            mode: selectedMode,
            mood: session.mood,
          }),
        });

        if (!response.ok) throw new Error('Failed to transform content');

        const data = await response.json();
        updateTransformedContent(selectedMode, data.transformed);
        const contentId = generateConceptId(session.originalContent);
        if (!isContentModeProcessed(contentId, selectedMode)) {
          extractAndAddConcepts(selectedMode, data.transformed);
          markContentModeProcessed(contentId, selectedMode);
        }
        refreshDueCount();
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
  }, [selectedMode, session.originalContent, session.mood, session.transformedContent, updateTransformedContent, refreshDueCount]);

  const handleModeChange = (mode: TransformMode) => {
    setSelectedMode(mode);
    setCurrentMode(mode);
    setTiktokIndex(0);
  };

  if (!session.originalContent) return null;

  return (
    <div className="min-h-screen bg-[#0D0D12] relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(108,92,231,0.12) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-4 py-8 relative z-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <BrainMascot state={isLoading ? 'thinking' : 'excited'} size="sm" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Your Transformed Content
              </h1>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                {session.mood && (
                  <span className="badge-purple inline-block">
                    {session.mood.replace('-', ' ')}
                  </span>
                )}
                {dueCounts && dueCounts.total > 0 && (
                  <button onClick={handleStartReview} className="text-left group">
                    <span className="badge-cyan flex items-center gap-1.5 group-hover:opacity-80 transition-opacity">
                      <Brain className="w-3 h-3" />
                      {dueCounts.total} due for review
                    </span>
                    <div className="flex gap-2 mt-0.5 flex-wrap">
                      {dueCounts.tiktok > 0 && (
                        <span className="text-xs text-gray-500">{dueCounts.tiktok} TikTok</span>
                      )}
                      {dueCounts.quiz > 0 && (
                        <span className="text-xs text-gray-500">{dueCounts.quiz} Quiz</span>
                      )}
                      {dueCounts.panic > 0 && (
                        <span className="text-xs text-gray-500">{dueCounts.panic} Panic</span>
                      )}
                      {dueCounts.simplify > 0 && (
                        <span className="text-xs text-gray-500">{dueCounts.simplify} Simplify</span>
                      )}
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
          <Link href="/chat">
            <button className="btn-secondary flex items-center gap-2 text-sm">
              <MessageSquare className="w-4 h-4" />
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
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all whitespace-nowrap text-sm"
                style={isSelected ? {
                  background: `linear-gradient(135deg, rgba(108,92,231,0.3), rgba(${mode.id === 'tiktok' ? '0,240,255' : mode.id === 'panic' ? '255,121,198' : mode.id === 'quiz' ? '255,209,102' : '108,92,231'},0.2))`,
                  border: `1px solid ${mode.color}55`,
                  color: mode.color,
                  boxShadow: `0 0 16px ${mode.color}33`,
                } : {
                  background: 'rgba(26,26,36,0.6)',
                  border: '1px solid rgba(108,92,231,0.15)',
                  color: '#6b7280',
                }}
              >
                <Icon className="w-4 h-4" />
                {mode.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="mb-8">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="w-16 h-16 rounded-2xl gradient-electric-lavender flex items-center justify-center mb-6 animate-pulse-glow">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
              <p className="text-xl text-white font-medium">Transforming your content...</p>
              <p className="text-gray-600 text-sm mt-2">This might take a few seconds</p>
            </div>
          ) : error ? (
            <div className="card-glass p-8 text-center">
              <p className="mb-4 text-sm" style={{ color: '#FF79C6' }}>{error}</p>
              <button onClick={() => handleModeChange(selectedMode)} className="btn-primary">
                Try Again
              </button>
            </div>
          ) : (
            <>
              {selectedMode === 'tiktok' && session.transformedContent.tiktok && (
                <TikTokCard
                  cards={session.transformedContent.tiktok}
                  currentIndex={tiktokIndex}
                  onNext={() => setTiktokIndex(Math.min(tiktokIndex + 1, session.transformedContent.tiktok!.length - 1))}
                  onPrev={() => setTiktokIndex(Math.max(tiktokIndex - 1, 0))}
                />
              )}

              {selectedMode === 'panic' && session.transformedContent.panic && (
                <PanicSheet data={session.transformedContent.panic} />
              )}

              {selectedMode === 'simplify' && session.transformedContent.simplify && (
                <div className="max-w-3xl mx-auto">
                  <div className="card-glass p-8">
                    <div
                      className="prose prose-invert prose-purple max-w-none"
                      dangerouslySetInnerHTML={{
                        __html: session.transformedContent.simplify
                          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                          .replace(/##\s(.*?)(\n|$)/g, '<h2 class="text-2xl font-bold text-white mt-6 mb-4">$1</h2>')
                          .replace(/\n\n/g, '</p><p class="text-gray-400 mb-4">')
                          .replace(/^(.+)$/, '<p class="text-gray-400 mb-4">$1</p>'),
                      }}
                    />
                  </div>
                </div>
              )}

              {selectedMode === 'quiz' && session.transformedContent.quiz && (
                <QuizInterface
                  questions={session.transformedContent.quiz}
                  onComplete={handleQuizComplete}
                />
              )}
            </>
          )}
        </div>

        {/* Back link */}
        <div className="text-center">
          <Link href="/upload">
            <button className="text-sm transition-colors duration-200" style={{ color: '#4b5563' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#6C5CE7')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#4b5563')}>
              ← Upload different content
            </button>
          </Link>
        </div>
      </div>

      {/* Review session modal */}
      {showReview && (
        <ReviewSession concepts={reviewConcepts} onClose={handleReviewClose} />
      )}
    </div>
  );
}
