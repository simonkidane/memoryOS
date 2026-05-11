'use client';

import { useState } from 'react';
import { SRConcept, QuizQuestion, TikTokCard } from '@/types';
import { recordReview } from '@/lib/spacedRepetition';
import { Brain, CheckCircle, XCircle, X } from 'lucide-react';

// ─── Type guards ─────────────────────────────────────────────────────────────

function isQuizQuestion(p: unknown): p is QuizQuestion {
  return typeof p === 'object' && p !== null && 'question' in p && 'options' in p;
}

function isTikTokCard(p: unknown): p is TikTokCard {
  return typeof p === 'object' && p !== null && 'hook' in p && 'emoji' in p;
}

// ─── Grade buttons (self-assessment) ─────────────────────────────────────────

function GradeButtons({ onGrade }: { onGrade: (quality: number) => void }) {
  return (
    <div className="flex gap-3 mt-4">
      <button
        onClick={() => onGrade(2)}
        className="flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all hover:opacity-80"
        style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.4)', color: '#f87171' }}
      >
        <XCircle className="w-4 h-4" />
        Still learning
      </button>
      <button
        onClick={() => onGrade(5)}
        className="flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all hover:opacity-80"
        style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', color: '#4ade80' }}
      >
        <CheckCircle className="w-4 h-4" />
        Got it!
      </button>
    </div>
  );
}

// ─── Multiple-choice review (quiz format with QuizQuestion payload) ───────────

function QuizReview({
  question,
  onGrade,
}: {
  question: QuizQuestion;
  onGrade: (quality: number) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isCorrect = selected === question.correctAnswer;

  return (
    <div className="card-glass p-8">
      <h3 className="text-xl font-semibold text-white mb-6">{question.question}</h3>

      <div className="space-y-3 mb-6">
        {question.options.map((option, i) => {
          const isSelected = selected === i;
          const isCorrectOpt = i === question.correctAnswer;
          const showGreen = submitted && isCorrectOpt;
          const showRed = submitted && isSelected && !isCorrect;

          return (
            <button
              key={i}
              onClick={() => !submitted && setSelected(i)}
              disabled={submitted}
              className={[
                'w-full p-4 rounded-lg text-left transition-all',
                isSelected && !submitted ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700',
                showGreen ? '!bg-green-600 text-white' : '',
                showRed ? '!bg-red-600 text-white' : '',
                submitted ? 'cursor-not-allowed' : 'cursor-pointer',
              ].join(' ')}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {showGreen && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
                {showRed && <XCircle className="w-5 h-5 flex-shrink-0" />}
              </div>
            </button>
          );
        })}
      </div>

      {submitted ? (
        <>
          <div
            className={`p-4 rounded-lg mb-6 ${
              isCorrect ? 'bg-green-500/10 border border-green-500' : 'bg-red-500/10 border border-red-500'
            }`}
          >
            <p className={`font-semibold mb-1 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
              {isCorrect ? 'Correct!' : 'Incorrect'}
            </p>
            <p className="text-gray-300 text-sm">{question.explanation}</p>
          </div>
          <button onClick={() => onGrade(isCorrect ? 5 : 2)} className="btn-primary w-full">
            Next →
          </button>
        </>
      ) : (
        <button
          onClick={() => setSubmitted(true)}
          disabled={selected === null}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Answer
        </button>
      )}
    </div>
  );
}

// ─── Self-assessment card (tiktok / panic / simplify, or quiz without payload) ─

function SelfAssessCard({
  concept,
  onGrade,
}: {
  concept: SRConcept;
  onGrade: (quality: number) => void;
}) {
  const [revealed, setRevealed] = useState(false);
  const { format, content, payload } = concept;

  if (format === 'tiktok') {
    const card = isTikTokCard(payload) ? payload : null;
    return (
      <>
        <div className="card-glass p-8 text-center">
          <div className="text-5xl mb-5">{card?.emoji ?? '🧠'}</div>
          <p className="text-xl font-semibold text-white leading-relaxed">
            {card ? card.hook : content}
          </p>
          {revealed && (
            <p className="text-gray-300 mt-5 leading-relaxed">
              {card ? card.explanation : content}
            </p>
          )}
        </div>
        {!revealed ? (
          <button onClick={() => setRevealed(true)} className="btn-secondary w-full mt-4">
            Reveal explanation
          </button>
        ) : (
          <GradeButtons onGrade={onGrade} />
        )}
      </>
    );
  }

  if (format === 'panic') {
    return (
      <>
        <div className="card-glass p-8 border-l-4 border-red-500">
          <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-3">
            High Yield Concept
          </p>
          <p className="text-lg text-gray-100 leading-relaxed">{content}</p>
        </div>
        {!revealed ? (
          <button onClick={() => setRevealed(true)} className="btn-secondary w-full mt-4">
            I recall this — confirm
          </button>
        ) : (
          <GradeButtons onGrade={onGrade} />
        )}
      </>
    );
  }

  // simplify and fallback
  return (
    <>
      <div className="card-glass p-8">
        <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">{content}</p>
      </div>
      {!revealed ? (
        <button onClick={() => setRevealed(true)} className="btn-secondary w-full mt-4">
          Did you know this?
        </button>
      ) : (
        <GradeButtons onGrade={onGrade} />
      )}
    </>
  );
}

// ─── Caught-up screen ─────────────────────────────────────────────────────────

function CaughtUpScreen({ count, onClose }: { count: number; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="card-glass p-12 max-w-md w-full text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h2 className="text-3xl font-bold text-white mb-3">You&apos;re all caught up!</h2>
        <p className="text-gray-400 mb-8">
          Reviewed {count} concept{count !== 1 ? 's' : ''}. Intervals updated — check back tomorrow!
        </p>
        <button onClick={onClose} className="btn-primary">
          Back to Study
        </button>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

interface ReviewSessionProps {
  concepts: SRConcept[];
  onClose: () => void;
}

const FORMAT_LABELS: Record<string, string> = {
  tiktok: '📱 TikTok Mode',
  quiz: '📝 Quiz Mode',
  panic: '⚡ Panic Mode',
  simplify: '📖 Simplify Mode',
};

export function ReviewSession({ concepts, onClose }: ReviewSessionProps) {
  const [index, setIndex] = useState(0);
  const [reviewed, setReviewed] = useState(0);
  const [done, setDone] = useState(false);

  if (concepts.length === 0 || done) {
    return <CaughtUpScreen count={reviewed} onClose={onClose} />;
  }

  const concept = concepts[index];
  const isLast = index === concepts.length - 1;

  const handleGrade = (quality: number) => {
    recordReview(concept.id, quality);
    setReviewed(r => r + 1);
    if (isLast) {
      setDone(true);
    } else {
      setIndex(i => i + 1);
    }
  };

  const isMultiChoice = concept.format === 'quiz' && isQuizQuestion(concept.payload);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5" style={{ color: '#00F0FF' }} />
            <span className="text-white font-semibold">Review Session</span>
            <span className="badge-cyan">{index + 1} / {concepts.length}</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors"
            aria-label="Close review"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-gray-800 rounded-full mb-5 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${(index / concepts.length) * 100}%`,
              background: 'linear-gradient(90deg, #6C5CE7, #00F0FF)',
            }}
          />
        </div>

        {/* Format label */}
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">
          {FORMAT_LABELS[concept.format] ?? concept.format}
        </p>

        {/* Concept card */}
        {isMultiChoice ? (
          <QuizReview
            key={concept.id}
            question={concept.payload as QuizQuestion}
            onGrade={handleGrade}
          />
        ) : (
          <SelfAssessCard
            key={concept.id}
            concept={concept}
            onGrade={handleGrade}
          />
        )}
      </div>
    </div>
  );
}
