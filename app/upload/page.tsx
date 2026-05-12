'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStudySession } from '@/contexts/study-session-context';
import { BrainMascot } from '@/components/brain-mascot';
import { ArrowLeft } from 'lucide-react';
import { addConcept, generateConceptId } from '@/lib/spacedRepetition';

export default function UploadPage() {
  const router = useRouter();
  const { setOriginalContent, session } = useStudySession();
  const [textContent, setTextContent] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleTextSubmit = async () => {
    if (!textContent.trim()) {
      setError('Please enter some content to study');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const text = textContent.trim();
      setOriginalContent(text);
      addConcept({
        id: generateConceptId(text),
        content: text.length > 300 ? text.slice(0, 297) + '…' : text,
        format: 'simplify',
      });
      router.push('/mood-check');
    } catch (err) {
      setError('Failed to process content. Please try again.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError('File is too large. Maximum size is 10MB.');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/process-upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'Failed to process file');
      const text: string = data.extractedText;
      setOriginalContent(text);
      addConcept({
        id: generateConceptId(text),
        content: text.length > 300 ? text.slice(0, 297) + '…' : text,
        format: 'simplify',
      });
      router.push('/mood-check');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file. Please try again.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D12] relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(108,92,231,0.12) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-3xl mx-auto">

          {/* Back */}
          <div className="mb-8">
            <Link href="/">
              <button className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm">
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            </Link>
          </div>

          {/* Header */}
          <div className="flex flex-col items-center text-center mb-10">
            <BrainMascot state={isProcessing ? 'thinking' : 'idle'} size="md" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-3 tracking-tight">
              Drop your notes.
            </h1>
            <p className="text-gray-400 text-lg">
              We&apos;ll make them make sense.
            </p>
            {session.mood && (
              <span className="inline-block badge-purple mt-3">
                Vibe: {session.mood.replace('-', ' ')}
              </span>
            )}
          </div>

          {/* Text Input Card */}
          <div className="card-glass p-6 mb-5">
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="Paste your study notes, textbook passages, lecture notes, or any material you want to learn..."
              className="w-full h-56 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 resize-none text-sm leading-relaxed"
              style={{
                background: 'rgba(13, 13, 18, 0.6)',
                border: '1px solid rgba(108, 92, 231, 0.2)',
              }}
              disabled={isProcessing}
            />
            <div className="flex justify-between items-center mt-4">
              <p className="text-xs text-gray-600">
                {textContent.length} characters
              </p>
              <button
                onClick={handleTextSubmit}
                disabled={isProcessing || !textContent.trim()}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isProcessing ? 'Processing...' : 'Transform →'}
              </button>
            </div>
          </div>

          {/* Upload option */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex-1 h-px" style={{ background: 'rgba(108,92,231,0.15)' }} />
            <span className="text-gray-600 text-xs">or upload a file</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(108,92,231,0.15)' }} />
          </div>

          <label className="flex items-center justify-center gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200 hover:border-[rgba(108,92,231,0.4)]"
                 style={{ background: 'rgba(26,26,36,0.4)', border: '1px dashed rgba(108,92,231,0.25)' }}>
            <span className="text-gray-500 text-sm">Upload PDF or Text file</span>
            <input type="file" accept=".pdf,.txt" onChange={handleFileUpload} className="hidden" />
          </label>

          {/* Error */}
          {error && (
            <div className="mt-5 rounded-xl p-4 text-center text-sm"
                 style={{ background: 'rgba(255,121,198,0.08)', border: '1px solid rgba(255,121,198,0.3)', color: '#FF79C6' }}>
              {error}
            </div>
          )}

          {/* Sample content */}
          <div className="mt-8 text-center">
            <button
              onClick={() => {
                setTextContent(
                  `Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to produce oxygen and energy in the form of sugar (glucose). This process occurs primarily in the chloroplasts of plant cells, specifically in the chlorophyll molecules.

The process can be divided into two stages:

1. Light-dependent reactions: These occur in the thylakoid membranes. Sunlight is absorbed by chlorophyll, which splits water molecules (H2O) into hydrogen and oxygen. The oxygen is released as a byproduct, while the hydrogen is used to create ATP and NADPH.

2. Light-independent reactions (Calvin Cycle): These occur in the stroma. The ATP and NADPH from the light-dependent reactions are used to convert carbon dioxide (CO2) into glucose. This process doesn't require light but depends on the products of the light-dependent reactions.

The overall equation for photosynthesis is:
6CO2 + 6H2O + light energy → C6H12O6 + 6O2

Photosynthesis is crucial for life on Earth as it produces oxygen and serves as the foundation of the food chain.`
                );
              }}
              className="text-sm transition-colors duration-200"
              style={{ color: '#6C5CE7' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#A78BFA')}
              onMouseLeave={e => (e.currentTarget.style.color = '#6C5CE7')}
            >
              Try with sample content (Photosynthesis)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
