'use client';

import { PanicSheet as PanicSheetType } from '@/types';
import { AlertCircle, HelpCircle, Lightbulb, BookOpen } from 'lucide-react';

interface PanicSheetProps {
  data: PanicSheetType;
}

export function PanicSheet({ data }: PanicSheetProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* High Yield Concepts */}
      <div className="card-glass p-6 border-l-4 border-red-500">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-red-500" />
          <h3 className="text-2xl font-bold text-white">HIGH YIELD CONCEPTS</h3>
        </div>
        <ul className="space-y-3">
          {data.highYield.map((concept, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-red-500 font-bold flex-shrink-0">#{index + 1}</span>
              <span className="text-gray-200 text-lg">{concept}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Likely Questions */}
      <div className="card-glass p-6 border-l-4 border-orange-500">
        <div className="flex items-center gap-3 mb-4">
          <HelpCircle className="w-6 h-6 text-orange-500" />
          <h3 className="text-2xl font-bold text-white">LIKELY QUESTIONS</h3>
        </div>
        <ul className="space-y-3">
          {data.likelyQuestions.map((question, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-orange-500 font-bold flex-shrink-0">Q{index + 1}</span>
              <span className="text-gray-200 text-lg">{question}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Mnemonics */}
      {data.mnemonics.length > 0 && (
        <div className="card-glass p-6 border-l-4 border-yellow-500">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="w-6 h-6 text-yellow-500" />
            <h3 className="text-2xl font-bold text-white">MNEMONICS</h3>
          </div>
          <ul className="space-y-3">
            {data.mnemonics.map((mnemonic, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-yellow-500 text-xl flex-shrink-0">💡</span>
                <span className="text-gray-200 text-lg">{mnemonic}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Key Terms */}
      <div className="card-glass p-6 border-l-4 border-purple-500">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-purple-500" />
          <h3 className="text-2xl font-bold text-white">KEY TERMS</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {data.keyTerms.map((term, index) => (
            <div key={index} className="bg-gray-900/50 p-4 rounded-lg">
              <div className="text-purple-400 font-semibold mb-1">{term.term}</div>
              <div className="text-gray-300 text-sm">{term.definition}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency footer */}
      <div className="text-center text-gray-400 text-sm border-t border-gray-800 pt-4">
        <p>⚡ Focus on HIGH YIELD first, then LIKELY QUESTIONS, then everything else</p>
      </div>
    </div>
  );
}
