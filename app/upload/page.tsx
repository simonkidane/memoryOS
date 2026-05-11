'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStudySession } from '@/contexts/study-session-context';
import { BrainMascot } from '@/components/brain-mascot';
import { Upload, FileText } from 'lucide-react';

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
      // For text input, we can directly set it
      setOriginalContent(textContent);
      router.push('/results');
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

    // Check file size (10MB max)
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

      if (!response.ok) {
        throw new Error('Failed to process file');
      }

      const data = await response.json();
      setOriginalContent(data.extractedText);
      router.push('/results');
    } catch (err) {
      setError('Failed to process file. Please try again or paste text instead.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <BrainMascot state={isProcessing ? 'thinking' : 'idle'} size="md" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-4">
              Upload your study material
            </h1>
            <p className="text-xl text-gray-300">
              Paste your notes or upload a PDF
            </p>
            {session.mood && (
              <p className="text-purple-400 mt-2">
                Vibe: {session.mood.replace('-', ' ')}
              </p>
            )}
          </div>

          {/* Info: Text input is primary */}
          <div className="text-center mb-6">
            <p className="text-gray-400 text-sm">
              Paste your notes below (PDF upload coming soon)
            </p>
          </div>

          {/* Text Input */}
          <div className="card-glass p-6 mb-6">
              <textarea
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                placeholder="Paste your study notes, textbook passages, lecture notes, or any material you want to learn..."
                className="w-full h-64 bg-gray-900/50 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                disabled={isProcessing}
              />
              <div className="flex justify-between items-center mt-4">
                <p className="text-sm text-gray-400">
                  {textContent.length} characters
                </p>
                <button
                  onClick={handleTextSubmit}
                  disabled={isProcessing || !textContent.trim()}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? 'Processing...' : 'Transform →'}
                </button>
              </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500 rounded-lg p-4 text-red-400 text-center">
              {error}
            </div>
          )}

          {/* Sample Content */}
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
              className="text-purple-400 hover:text-purple-300 underline text-sm"
            >
              Try with sample content (Photosynthesis)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
