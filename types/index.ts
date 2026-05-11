export type MoodType = 'locked-in' | 'brain-fog' | 'adhd-spiral' | 'panic-mode' | null;

export type TransformMode = 'simplify' | 'tiktok' | 'panic' | 'quiz';

export interface TikTokCard {
  hook: string;
  emoji: string;
  explanation: string;
  cardNumber: number;
}

export interface PanicSheet {
  highYield: string[];
  likelyQuestions: string[];
  mnemonics: string[];
  keyTerms: { term: string; definition: string }[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface TransformedContent {
  simplify?: string;
  tiktok?: TikTokCard[];
  panic?: PanicSheet;
  quiz?: QuizQuestion[];
}

export interface StudySession {
  mood: MoodType;
  originalContent: string;
  transformedContent: TransformedContent;
  currentMode: TransformMode | null;
  chatHistory: ChatMessage[];
}

export interface SRConcept {
  id: string;
  content: string;
  format: TransformMode;
  payload?: QuizQuestion | TikTokCard | string;
  dueDate: number;
  interval: number;
  easeFactor: number;
  repetitions: number;
}
