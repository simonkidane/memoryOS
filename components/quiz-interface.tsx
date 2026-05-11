'use client';

import { useState, useEffect, useRef } from 'react';
import { QuizQuestion } from '@/types';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

export interface QuizResult {
  questionIndex: number;
  correct: boolean;
}

interface QuizInterfaceProps {
  questions: QuizQuestion[];
  onComplete?: (results: QuizResult[]) => void;
}

export function QuizInterface({ questions, onComplete }: QuizInterfaceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [questionResults, setQuestionResults] = useState<Record<number, boolean>>({});
  const hasCalledComplete = useRef(false);

  const currentQuestion = questions[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
  const isComplete = answeredQuestions.length === questions.length;

  const handleAnswerSelect = (index: number) => {
    if (showExplanation) return; // Don't allow changing after submitting
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    setShowExplanation(true);

    if (!answeredQuestions.includes(currentIndex)) {
      setAnsweredQuestions([...answeredQuestions, currentIndex]);
      setQuestionResults(prev => ({ ...prev, [currentIndex]: isCorrect }));
      if (isCorrect) {
        setScore(score + 1);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handleRestart = () => {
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
    const results: QuizResult[] = Object.entries(questionResults).map(
      ([idx, correct]) => ({ questionIndex: Number(idx), correct })
    );
    onComplete?.(results);
  }, [isComplete, questionResults, onComplete]);

  if (isComplete) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="card-glass p-12">
          <div className="text-6xl mb-6">
            {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'}
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Quiz Complete!</h2>
          <div className="text-6xl font-bold text-gradient mb-6">
            {score} / {questions.length}
          </div>
          <p className="text-xl text-gray-300 mb-8">
            {percentage >= 80
              ? 'Excellent work! You really know this stuff!'
              : percentage >= 60
              ? 'Good job! You\'re getting there!'
              : 'Keep practicing! You\'ll get it!'}
          </p>
          <button onClick={handleRestart} className="btn-primary">
            <RotateCcw className="w-5 h-5 inline mr-2" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>Score: {score}/{answeredQuestions.length}</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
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
                  ${isSelected && !showExplanation
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }
                  ${showCorrect ? 'bg-green-600 text-white' : ''}
                  ${showIncorrect ? 'bg-red-600 text-white' : ''}
                  ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showCorrect && <CheckCircle className="w-5 h-5" />}
                  {showIncorrect && <XCircle className="w-5 h-5" />}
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
              {isCorrect ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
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
              {currentIndex < questions.length - 1 ? 'Next Question →' : 'Finish Quiz'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
