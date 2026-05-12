import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File too large. Maximum size is 10MB.' }, { status: 400 });
    }

    let extractedText = '';

    if (file.type === 'application/pdf') {
      const buffer = Buffer.from(await file.arrayBuffer());
      // Dynamic import prevents Next.js from bundling pdf-parse (it needs real Node.js require)
      const pdfParse = (await import('pdf-parse')).default;
      const result = await pdfParse(buffer);
      extractedText = result.text;
    } else if (file.type === 'text/plain') {
      extractedText = await file.text();
    } else {
      return NextResponse.json(
        { error: 'Unsupported file type. Please upload a PDF or .txt file.' },
        { status: 400 }
      );
    }

    extractedText = extractedText.replace(/\s+/g, ' ').replace(/\n\s*\n/g, '\n\n').trim();

    if (!extractedText || extractedText.length < 50) {
      return NextResponse.json({ error: 'File content is too short or empty.' }, { status: 400 });
    }

    return NextResponse.json({
      extractedText,
      wordCount: extractedText.split(/\s+/).length,
      success: true,
    });
  } catch (error) {
    console.error('Error processing upload:', error);
    return NextResponse.json({ error: 'Failed to process file. Please try again.' }, { status: 500 });
  }
}
