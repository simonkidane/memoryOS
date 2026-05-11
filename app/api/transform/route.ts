import { NextRequest, NextResponse } from 'next/server';
import { getOpenAIClient, MODEL } from '@/lib/openai';
import {
  TIKTOK_PROMPT,
  PANIC_PROMPT,
  SIMPLIFY_PROMPT,
  QUIZ_PROMPT,
} from '@/lib/prompts';
import { MoodType, TransformMode } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { content, mode, mood } = await request.json();

    if (!content) {
      return NextResponse.json(
        { error: 'No content provided' },
        { status: 400 }
      );
    }

    if (!mode) {
      return NextResponse.json(
        { error: 'No transformation mode specified' },
        { status: 400 }
      );
    }

    // Select appropriate prompt based on mode
    let prompt = '';
    switch (mode as TransformMode) {
      case 'tiktok':
        prompt = TIKTOK_PROMPT(content, mood as MoodType);
        break;
      case 'panic':
        prompt = PANIC_PROMPT(content);
        break;
      case 'simplify':
        prompt = SIMPLIFY_PROMPT(content, mood as MoodType);
        break;
      case 'quiz':
        prompt = QUIZ_PROMPT(content, mood as MoodType);
        break;
      default:
        return NextResponse.json(
          { error: 'Invalid transformation mode' },
          { status: 400 }
        );
    }

    // Call OpenAI API
    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const responseText = completion.choices[0]?.message?.content;

    if (!responseText) {
      throw new Error('No response from AI');
    }

    // Parse response based on mode
    let transformed;
    if (mode === 'simplify') {
      // Simplify returns plain text
      transformed = responseText;
    } else {
      // Other modes return JSON
      try {
        // Remove markdown code blocks if present
        const cleanedResponse = responseText
          .replace(/```json\n?/g, '')
          .replace(/```\n?/g, '')
          .trim();
        transformed = JSON.parse(cleanedResponse);
      } catch (parseError) {
        console.error('Failed to parse AI response:', parseError);
        console.error('Raw response:', responseText);
        throw new Error('Failed to parse AI response');
      }
    }

    return NextResponse.json({
      mode,
      transformed,
      success: true,
    });
  } catch (error) {
    console.error('Error in transform API:', error);
    return NextResponse.json(
      { error: 'Failed to transform content. Please try again.' },
      { status: 500 }
    );
  }
}
