import { NextRequest, NextResponse } from 'next/server';
import { getOpenAIClient, MODEL } from '@/lib/openai';
import { CHAT_SYSTEM_PROMPT } from '@/lib/prompts';
import { MoodType, ChatMessage } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { message, originalContent, mood, chatHistory } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'No message provided' },
        { status: 400 }
      );
    }

    if (!originalContent) {
      return NextResponse.json(
        { error: 'No study content found' },
        { status: 400 }
      );
    }

    // Build conversation history for OpenAI
    const messages: any[] = [
      {
        role: 'system',
        content: CHAT_SYSTEM_PROMPT(originalContent, mood as MoodType),
      },
    ];

    // Add last 10 messages from chat history for context
    const recentHistory = (chatHistory as ChatMessage[]).slice(-10);
    for (const msg of recentHistory) {
      messages.push({
        role: msg.role,
        content: msg.content,
      });
    }

    // Add current message
    messages.push({
      role: 'user',
      content: message,
    });

    // Call OpenAI API
    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const response = completion.choices[0]?.message?.content;

    if (!response) {
      throw new Error('No response from AI');
    }

    return NextResponse.json({
      response,
      success: true,
    });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Failed to get response. Please try again.' },
      { status: 500 }
    );
  }
}
