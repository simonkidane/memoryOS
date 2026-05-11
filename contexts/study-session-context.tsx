'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  MoodType,
  TransformMode,
  TransformedContent,
  ChatMessage,
  StudySession
} from '@/types';

interface StudySessionContextType {
  session: StudySession;
  setMood: (mood: MoodType) => void;
  setOriginalContent: (content: string) => void;
  updateTransformedContent: (mode: TransformMode, data: any) => void;
  setCurrentMode: (mode: TransformMode | null) => void;
  addChatMessage: (message: ChatMessage) => void;
  resetSession: () => void;
}

const initialSession: StudySession = {
  mood: null,
  originalContent: '',
  transformedContent: {},
  currentMode: null,
  chatHistory: [],
};

const StudySessionContext = createContext<StudySessionContextType | undefined>(undefined);

export function StudySessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<StudySession>(initialSession);

  const setMood = (mood: MoodType) => {
    setSession(prev => ({ ...prev, mood }));
  };

  const setOriginalContent = (content: string) => {
    setSession(prev => ({ ...prev, originalContent: content }));
  };

  const updateTransformedContent = (mode: TransformMode, data: any) => {
    setSession(prev => ({
      ...prev,
      transformedContent: {
        ...prev.transformedContent,
        [mode]: data,
      },
    }));
  };

  const setCurrentMode = (mode: TransformMode | null) => {
    setSession(prev => ({ ...prev, currentMode: mode }));
  };

  const addChatMessage = (message: ChatMessage) => {
    setSession(prev => ({
      ...prev,
      chatHistory: [...prev.chatHistory, message],
    }));
  };

  const resetSession = () => {
    setSession(initialSession);
  };

  return (
    <StudySessionContext.Provider
      value={{
        session,
        setMood,
        setOriginalContent,
        updateTransformedContent,
        setCurrentMode,
        addChatMessage,
        resetSession,
      }}
    >
      {children}
    </StudySessionContext.Provider>
  );
}

export function useStudySession() {
  const context = useContext(StudySessionContext);
  if (context === undefined) {
    throw new Error('useStudySession must be used within a StudySessionProvider');
  }
  return context;
}
