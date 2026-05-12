'use client';

import Link from 'next/link';
import { BrainMascot } from '@/components/brain-mascot';
import { Sparkles, Zap, MessageSquare } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0D0D12] relative overflow-hidden">
      {/* Ambient glow layers */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(108,92,231,0.18) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,240,255,0.07) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">

          {/* Brain Mascot */}
          <div className="mb-8">
            <BrainMascot state="excited" size="lg" />
          </div>

          {/* Hero Text */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            <span className="text-white">Your brain isn&apos;t broken.</span>
            <br />
            <span className="text-gradient">Your study tools are.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
            MemoryOS turns boring notes into engaging learning experiences your brain actually loves.
          </p>

          {/* Feature badges */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            <span className="badge-cyan flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> AI-Powered
            </span>
            <span className="badge-purple flex items-center gap-1.5">
              <span>♡</span> Emotionally Intelligent
            </span>
            <span className="badge-pink flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Made for Gen Z
            </span>
          </div>

          {/* CTA */}
          <Link href="/upload">
            <button className="btn-primary text-lg px-10 py-4">
              Start Studying
            </button>
          </Link>

          <p className="text-gray-600 mt-4 text-sm">
            No login required. Just paste your notes and go.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto">
          <div className="card-feature group">
            <div className="w-12 h-12 rounded-xl gradient-cyber-dream flex items-center justify-center mb-4 group-hover:scale-110 transition-transform glow-cyan">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">TikTokify</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Dense textbooks → swipeable learning cards with hooks, emoji, and Gen Z vibes
            </p>
          </div>

          <div className="card-feature group">
            <div className="w-12 h-12 rounded-xl gradient-sunset-focus flex items-center justify-center mb-4 group-hover:scale-110 transition-transform glow-pink">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Panic Mode</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              11pm before exam? Get high-yield concepts, likely questions, and mnemonics instantly
            </p>
          </div>

          <div className="card-feature group">
            <div className="w-12 h-12 rounded-xl gradient-electric-lavender flex items-center justify-center mb-4 group-hover:scale-110 transition-transform glow-purple">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">AI Tutor</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Chat with an AI that knows your notes and adapts to your brain fog, ADHD, or panic
            </p>
          </div>
        </div>

        {/* Footer tagline */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-sm">
            Built for students with ADHD, brain fog, and information overload
          </p>
        </div>
      </div>
    </div>
  );
}
