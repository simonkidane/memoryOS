import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Check file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 10MB.' },
        { status: 400 }
      );
    }

    let extractedText = '';

    if (file.type === 'application/pdf') {
      // For MVP, PDF support is basic - recommend using text paste instead
      return NextResponse.json(
        { error: 'PDF upload coming soon! Please copy and paste your text for now.' },
        { status: 400 }
      );
    } else if (file.type === 'text/plain') {
      // Process text file
      extractedText = await file.text();
    } else {
      return NextResponse.json(
        { error: 'Invalid file type. Please upload TXT files or paste text.' },
        { status: 400 }
      );
    }

    // Clean up the text
    extractedText = extractedText
      .replace(/\s+/g, ' ')
      .replace(/\n\s*\n/g, '\n\n')
      .trim();

    if (!extractedText || extractedText.length < 50) {
      return NextResponse.json(
        { error: 'File content is too short or empty.' },
        { status: 400 }
      );
    }

    const wordCount = extractedText.split(/\s+/).length;

    return NextResponse.json({
      extractedText,
      wordCount,
      success: true,
    });
  } catch (error) {
    console.error('Error processing upload:', error);
    return NextResponse.json(
      { error: 'Failed to process file. Please try again.' },
      { status: 500 }
    );
  }
}
