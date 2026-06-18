import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Voice ID for "Adam" (Professional, clear male voice)
const VOICE_ID = 'TX3LPaxmHKxFdv7VOQHJ';

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ELEVENLABS_API_KEY) {
      return NextResponse.json(
        { error: 'ElevenLabs API Key is missing on the server.' },
        { status: 500 }
      );
    }

    const { text } = await req.json();

    if (!text || !text.trim()) {
      return NextResponse.json(
        { error: 'No text provided for speech synthesis.' },
        { status: 400 }
      );
    }

    // Call ElevenLabs API
    // Using eleven_flash_v2_5 model for maximum speed / lowest latency
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'xi-api-key': process.env.ELEVENLABS_API_KEY,
      },
      body: JSON.stringify({
        text: text.trim(),
        model_id: 'eleven_flash_v2_5',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('ElevenLabs TTS failed:', errorText);
      throw new Error(`ElevenLabs API error: ${errorText}`);
    }

    // Get the binary audio data
    const audioBuffer = await response.arrayBuffer();

    // Return the audio buffer as an mpeg stream
    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.byteLength.toString(),
      },
    });
  } catch (error: any) {
    console.error('Error in speak route:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error during speech synthesis' },
      { status: 500 }
    );
  }
}
