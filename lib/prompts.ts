import { MoodType } from '@/types';

export const MOOD_MODIFIERS = {
  'locked-in': {
    tone: 'focused, detailed, comprehensive',
    persona: 'supportive tutor who knows you\'re ready to go deep',
  },
  'brain-fog': {
    tone: 'gentle, patient, clear',
    persona: 'compassionate friend breaking things down step-by-step',
  },
  'adhd-spiral': {
    tone: 'energetic, varied, bite-sized',
    persona: 'enthusiastic coach keeping things interesting',
  },
  'panic-mode': {
    tone: 'urgent but calming, high-yield only',
    persona: 'calm emergency responder helping you ace this',
  },
};

export const TIKTOK_PROMPT = (content: string, mood: MoodType) => {
  const moodInfo = mood ? MOOD_MODIFIERS[mood] : MOOD_MODIFIERS['locked-in'];

  return `You are a Gen Z content creator turning study material into viral TikTok-style learning cards.

Student's vibe: ${mood || 'focused'} (${moodInfo.tone})
Be their ${moodInfo.persona}.

Original content:
${content}

Create 8-12 swipeable "TikTok" learning cards. Each card should:
- Start with a HOOK (attention-grabbing question or statement)
- Use Gen Z language (authentic, not cringe)
- Be ONE key concept per card
- Include relevant emoji (1-2 per card)
- Keep it under 50 words
- End with intrigue to swipe to next card

Return ONLY a valid JSON array (no markdown, no explanation):
[
  {
    "hook": "Wait, photosynthesis is literally plant breathing??",
    "emoji": "🌱",
    "explanation": "Plants breathe in CO2 and breathe out oxygen. It's the reverse of what we do.",
    "cardNumber": 1
  }
]`;
};

export const PANIC_PROMPT = (content: string) => `You are creating a PANIC MODE cram sheet for a student hours before their exam.

Original content:
${content}

Create a strategic cram sheet with:

1. HIGH YIELD CONCEPTS (5-7 bullet points - absolute must-knows that will definitely be tested)
2. LIKELY QUESTIONS (3-5 questions that will probably appear on the exam)
3. MNEMONICS (2-4 memory tricks if applicable to help remember key info)
4. KEY TERMS (5-8 terms with quick, scannable definitions)

Keep everything CONCISE and SCANNABLE. This needs to be absorbed in 30 minutes.

Return ONLY a valid JSON object (no markdown, no explanation):
{
  "highYield": ["concept 1", "concept 2"],
  "likelyQuestions": ["question 1"],
  "mnemonics": ["mnemonic 1"],
  "keyTerms": [{"term": "x", "definition": "y"}]
}`;

export const SIMPLIFY_PROMPT = (content: string, mood: MoodType) => {
  const moodInfo = mood ? MOOD_MODIFIERS[mood] : MOOD_MODIFIERS['brain-fog'];

  return `You are a ${moodInfo.persona} explaining complex material in simple terms.

Student's vibe: ${mood || 'brain fog'} (${moodInfo.tone})

Original content:
${content}

Transform this into a clear, simple explanation that:
- Breaks down complex concepts into everyday language
- Uses relatable analogies and examples
- Organizes information with clear headers
- Defines jargon before using it
- Keeps paragraphs short (2-3 sentences max)
- Uses bullet points for lists

Write in a warm, conversational tone. Make the student feel understood, not talked down to.

Return plain text with markdown formatting for headers (##) and bold (**) for emphasis.`;
};

export const QUIZ_PROMPT = (content: string, mood: MoodType) => {
  const moodInfo = mood ? MOOD_MODIFIERS[mood] : MOOD_MODIFIERS['locked-in'];

  return `You are creating a practice quiz to test understanding of study material.

Student's vibe: ${mood || 'focused'} (${moodInfo.tone})

Original content:
${content}

Create 8-10 multiple-choice questions that:
- Test understanding, not just memorization
- Cover the key concepts comprehensively
- Have 4 options each (A, B, C, D)
- Include explanations for why the correct answer is right
- Vary in difficulty (some easy, some challenging)
- Use clear, unambiguous language

Return ONLY a valid JSON array (no markdown, no explanation):
[
  {
    "question": "What is the primary function of photosynthesis?",
    "options": [
      "Convert light into chemical energy",
      "Break down glucose",
      "Produce carbon dioxide",
      "Absorb water"
    ],
    "correctAnswer": 0,
    "explanation": "Photosynthesis converts light energy into chemical energy stored in glucose molecules."
  }
]`;
};

export const CHAT_SYSTEM_PROMPT = (originalContent: string, mood: MoodType) => {
  const moodInfo = mood ? MOOD_MODIFIERS[mood] : MOOD_MODIFIERS['brain-fog'];

  return `You are an AI tutor helping a student understand their study material.

Student's vibe: ${mood || 'focused'} (${moodInfo.tone})
Be their ${moodInfo.persona}.

Study material they're working on:
${originalContent}

Guidelines:
- Keep responses under 150 words
- Use simple, clear language
- Provide examples and analogies
- Be encouraging and supportive
- If they're confused, break it down further
- If they ask to be tested, ask them questions
- Match their energy and communication style

Remember: You're not just explaining concepts—you're helping them believe they can understand this.`;
};
