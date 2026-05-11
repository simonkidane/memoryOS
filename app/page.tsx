'use client';

import Link from 'next/link';
import { BrainMascot } from '@/components/brain-mascot';
import { Sparkles, Zap, MessageSquare } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Brain Mascot */}
          <div className="mb-8">
            <BrainMascot state="excited" size="lg" />
          </div>

          {/* Hero Text */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Your brain isn&apos;t broken.</span>
            <br />
            <span className="text-gradient">Your study tools are.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl">
            Transform boring study materials into TikTok-style cards, panic mode cram sheets,
            and AI-powered learning that actually works for your brain.
          </p>

          {/* CTA Button */}
          <Link href="/mood-check">
            <button className="btn-primary text-xl px-8 py-4">
              Start Studying
            </button>
          </Link>

          <p className="text-gray-400 mt-4 text-sm">
            No login required. Just paste your notes and go.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto">
          {/* TikTokify */}
          <div className="card-feature group">
            <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">TikTokify</h3>
            <p className="text-gray-400">
              Dense textbooks → swipeable learning cards with hooks, emoji, and Gen Z vibes
            </p>
          </div>

          {/* Panic Mode */}
          <div className="card-feature group">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Panic Mode</h3>
            <p className="text-gray-400">
              11pm before exam? Get high-yield concepts, likely questions, and mnemonics instantly
            </p>
          </div>

          {/* AI Tutor */}
          <div className="card-feature group">
            <div className="w-12 h-12 rounded-lg gradient-electric flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">AI Tutor</h3>
            <p className="text-gray-400">
              Chat with an AI that knows your notes and adapts to your brain fog, ADHD, or panic
            </p>
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center mt-16">
          <p className="text-gray-500 text-sm">
            Built for students with ADHD, brain fog, and information overload
          </p>
        </div>
      </div>
    </div>
  );
}
