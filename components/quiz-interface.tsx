'use client';

import { useState, useEffect, useRef } from 'react';
import { QuizQuestion } from '@/types';
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';

export interface QuizResult {
  questionIndex: number;
  questionText: string;
  correct: boolean;
}

interface Attempt {
  score: number;
  total: number;
}

interface QuizInterfaceProps {
  questions: QuizQuestion[];
  onComplete?: (results: QuizResult[]) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function QuizInterface({ questions, onComplete }: QuizInterfaceProps) {
  const [shuffledQuestions, setShuffledQuestions] = useState<QuizQuestion[]>(() => [...questions]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [questionResults, setQuestionResults] = useState<Record<number, boolean>>({});
  const hasCalledComplete = useRef(false);

  const currentQuestion = shuffledQuestions[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion?.correctAnswer;
  const isComplete = answeredQuestions.length === shuffledQuestions.length;

  const handleAnswerSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    setShowExplanation(true);
    if (!answeredQuestions.includes(currentIndex)) {
      setAnsweredQuestions(prev => [...prev, currentIndex]);
      setQuestionResults(prev => ({ ...prev, [currentIndex]: isCorrect }));
      if (isCorrect) setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < shuffledQuestions.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handleRestart = () => {
    // Save this attempt to history before resetting
    setAttempts(prev => [...prev, { score, total: shuffledQuestions.length }]);
    // Shuffle for a fresh order
    setShuffledQuestions(shuffle(questions));
    // Reset all quiz state
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnsweredQuestions([]);
    setQuestionResults({});
    hasCalledComplete.current = false;
  };

  useEffect(() => {
    if (!isComplete || hasCalledComplete.current) return;
    hasCalledComplete.current = true;
    const results: QuizResult[] = Object.entries(questionResults).map(([idx, correct]) => ({
      questionIndex: Number(idx),
      questionText: shuffledQuestions[Number(idx)]?.question ?? '',
      correct,
    }));
    onComplete?.(results);
  }, [isComplete, questionResults, onComplete, shuffledQuestions]);

  // ── Completion screen ──────────────────────────────────────────────────────

  if (isComplete) {
    const percentage = Math.round((score / shuffledQuestions.length) * 100);
    const attemptNumber = attempts.length + 1;

    return (
      <div className="max-w-2xl mx-auto">
        <div className="card-glass p-10 text-center">

          {/* Attempt label */}
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Attempt {attemptNumber}
          </p>

          {/* Emoji */}
          <div className="text-6xl mb-4">
            {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'}
          </div>

          <h2 className="text-3xl font-bold text-white mb-3">Quiz Complete!</h2>

          {/* Score */}
          <div className="text-6xl font-bold text-gradient mb-2">
            {score} / {shuffledQuestions.length}
          </div>
          <p className="text-gray-400 mb-2">{percentage}%</p>

          <p className="text-lg text-gray-300 mb-8">
            {percentage >= 80
              ? 'Excellent work! You really know this stuff!'
              : percentage >= 60
              ? "Good job! You're getting there!"
              : 'Keep practicing! You\'ll get it!'}
          </p>

          {/* Attempt history */}
          {attempts.length > 0 && (
            <div className="mb-8 text-left">
              <div className="flex items-center gap-2 mb-3">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  Previous Attempts
                </h3>
              </div>
              <div className="space-y-2">
                {attempts.map((a, i) => {
                  const pct = Math.round((a.score / a.total) * 100);
                  const prevPct = i > 0 ? Math.round((attempts[i - 1].score / attempts[i - 1].total) * 100) : null;
                  const delta = prevPct !== null ? pct - prevPct : null;

                  return (
                    <div
                      key={i}
                      className="flex justify-between items-center px-4 py-2.5 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(108,92,231,0.15)' }}
                    >
                      <span className="text-gray-400 text-sm">Attempt {i + 1}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-white font-medium">{a.score}/{a.total}</span>
                        <span
                          className="text-xs font-semibold px-2 py-0.5 rounded-full"
                          style={{
                            background: pct >= 80
                              ? 'rgba(34,197,94,0.15)'
                              : pct >= 60
                              ? 'rgba(251,191,36,0.15)'
                              : 'rgba(239,68,68,0.15)',
                            color: pct >= 80 ? '#4ade80' : pct >= 60 ? '#fbbf24' : '#f87171',
                          }}
                        >
                          {pct}%
                        </span>
                        {delta !== null && (
                          <span
                            className="text-xs font-semibold"
                            style={{ color: delta > 0 ? '#4ade80' : delta < 0 ? '#f87171' : '#6b7280' }}
                          >
                            {delta > 0 ? `↑+${delta}%` : delta < 0 ? `↓${delta}%` : '→0%'}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <button onClick={handleRestart} className="btn-primary">
            <RotateCcw className="w-4 h-4 inline mr-2" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ── In-progress screen ─────────────────────────────────────────────────────

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Question {currentIndex + 1} of {shuffledQuestions.length}</span>
          <div className="flex items-center gap-3">
            <span>Score: {score}/{answeredQuestions.length}</span>
            {attempts.length > 0 && (
              <span className="text-gray-600">Attempt {attempts.length + 1}</span>
            )}
          </div>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / shuffledQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="card-glass p-8">
        <h3 className="text-2xl font-semibold text-white mb-6">
          {currentQuestion.question}
        </h3>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectAnswer = index === currentQuestion.correctAnswer;
            const showCorrect = showExplanation && isCorrectAnswer;
            const showIncorrect = showExplanation && isSelected && !isCorrect;

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showExplanation}
                className={`
                  w-full p-4 rounded-lg text-left transition-all
                  ${isSelected && !showExplanation ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}
                  ${showCorrect ? '!bg-green-600 text-white' : ''}
                  ${showIncorrect ? '!bg-red-600 text-white' : ''}
                  ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showCorrect && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
                  {showIncorrect && <XCircle className="w-5 h-5 flex-shrink-0" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div className={`p-4 rounded-lg mb-6 ${
            isCorrect ? 'bg-green-500/10 border border-green-500' : 'bg-red-500/10 border border-red-500'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              {isCorrect
                ? <CheckCircle className="w-5 h-5 text-green-500" />
                : <XCircle className="w-5 h-5 text-red-500" />
              }
              <span className={`font-semibold ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                {isCorrect ? 'Correct!' : 'Incorrect'}
              </span>
            </div>
            <p className="text-gray-300">{currentQuestion.explanation}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between">
          {!showExplanation ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          ) : (
            <button onClick={handleNext} className="btn-primary">
              {currentIndex < shuffledQuestions.length - 1 ? 'Next Question →' : 'Finish Quiz'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
