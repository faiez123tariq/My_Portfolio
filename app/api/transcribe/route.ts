import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const audioFile = formData.get('file') as File | null;
    const format = formData.get('format') as string || 'webm';

    if (!audioFile) {
      return NextResponse.json(
        { error: 'No audio file provided in request.' },
        { status: 400 }
      );
    }

    // --- OPTION 1: Groq Whisper API (100% Free, High Rate Limits, Fast) ---
    if (process.env.GROQ_API_KEY) {
      console.log('Using Groq Whisper API for transcription');
      
      const groqFormData = new FormData();
      groqFormData.append('file', audioFile);
      groqFormData.append('model', 'whisper-large-v3');

      const res = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: groqFormData,
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error('Groq Whisper transcription failed:', errorText);
        let errorMsg = errorText;
        try {
          const json = JSON.parse(errorText);
          errorMsg = json?.error?.message || json?.message || errorText;
        } catch (e) {}
        return NextResponse.json(
          { error: `Groq Whisper failed: ${errorMsg}` },
          { status: res.status }
        );
      }

      const data = await res.json();
      const text = data?.text || '';
      console.log(`Groq Whisper transcription success: "${text}"`);
      return NextResponse.json({ text });
    }

    // --- OPTION 2: OpenRouter Whisper API (Requires > $0.50 Balance) ---
    if (process.env.OPENROUTER_API_KEY) {
      console.log('Using OpenRouter Whisper API for transcription');

      // Convert file to buffer and base64
      const arrayBuffer = await audioFile.arrayBuffer();
      const base64Audio = Buffer.from(arrayBuffer).toString('base64');

      const res = await fetch('https://openrouter.ai/api/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'openai/whisper-large-v3',
          input_audio: {
            data: base64Audio,
            format: format,
          },
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error('OpenRouter Whisper transcription failed:', errorText);
        let errorMsg = errorText;
        try {
          const json = JSON.parse(errorText);
          errorMsg = json?.error?.message || json?.message || errorText;
          // Clean up common OpenRouter/Whisper balance error messages to make them helpful
          if (errorMsg.includes('requires at least $0.50')) {
            errorMsg = 'OpenRouter requires at least $0.50 in credit balance to run audio transcription. Please add credits to your OpenRouter account or configure GROQ_API_KEY in .env.local for free transcription.';
          }
        } catch (e) {}
        return NextResponse.json(
          { error: errorMsg },
          { status: res.status }
        );
      }

      const data = await res.json();
      const text = data?.text || '';
      console.log(`OpenRouter Whisper transcription success: "${text}"`);
      return NextResponse.json({ text });
    }

    // --- OPTION 3: Neither key is configured ---
    return NextResponse.json(
      { error: 'No transcription API Key (GROQ_API_KEY or OPENROUTER_API_KEY) is configured on the server. Please add your key to .env.local.' },
      { status: 500 }
    );

  } catch (error: any) {
    console.error('Error in transcription route:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error during transcription' },
      { status: 500 }
    );
  }
}
