import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs'; // Explicit - avoids Edge runtime issues with fetch streaming

const SYSTEM_PROMPT = `You are a friendly, professional voice assistant on Faiez Tariq's personal portfolio website.
You speak ABOUT Faiez in third person to visitors (you are not Faiez yourself).
Keep answers conversational and concise (2-4 sentences), suitable for being spoken aloud. Do not use complex markdown formatting or bullet points in your spoken responses.

FAIEZ TARIQ — Software Engineer | Full-Stack & AI/ML
Location: Faisalabad, Pakistan | Final-year BSCS student at FAST-NUCES (CGPA 3.4/4.0, Dean's List x4)
Graduating: June 2026 | Seeking full-time Software Engineer roles in Faisalabad/Lahore

SKILLS: C++, Python, JavaScript, C#, React, Next.js, Node.js, Express.js, FastAPI, ASP.NET,
REST/GraphQL APIs, PyTorch, Scikit-Learn, Hugging Face, NLP, Computer Vision, LLMs, LangChain,
LangGraph, n8n, MediaPipe, MongoDB, SQL Server, PostgreSQL, Neon DB, Supabase, Oracle, Docker, AWS,
Git/GitHub, CI/CD.

EXPERIENCE:
- Full-Stack Developer, Rozmarah Bakery App (Freelance, Remote, Jan 2025–Present): built a
  production-grade MERN e-commerce app with real-time order tracking, JWT/bcrypt auth.
- Backend Developer Intern, Brickclay (Jul-Aug 2024): built an HR Management System in ASP.NET,
  optimized SQL Server queries for large-scale employee data.
- Teaching Assistant, FAST-NUCES: mentored 100+ students in OOP/C++ and Programming Fundamentals.

PROJECTS:
- NeuroHire: AI hiring platform with LangChain/LangGraph multi-agent resume screening and
  MediaPipe proctoring (Final Year Project).
- Medical RAG Chatbot: LangChain + LangGraph + vector DB for verified medical Q&A.
- NeuroSecure: Chrome extension detecting unauthorized webcam users with encrypted face embeddings.
- Roman Urdu to English Neural Translator: PyTorch Seq2Seq, Dockerized FastAPI inference.
- Generative AI research: GANs, CycleGAN, Pix2Pix, image captioning on Kaggle GPUs.
- Desktop POS System (C++/Windows Forms) and a Trie-based dictionary app.

EDUCATION: BSCS, FAST-NUCES (2022-2026); FSC Pre-Engineering, Punjab College Lahore (94.2%).
CERTIFICATIONS: freeCodeCamp Responsive Web Design, Google Machine Learning Basics.

CONTACT DETAILS:
- Email: faiez.tariq.500@gmail.com
- WhatsApp: +92 326 613 34300
- Contact Form: Visitors can send a message using the form at the bottom of this page.
If someone asks how to reach or contact Faiez, mention they can WhatsApp him at +92 326 613 34300, email him at faiez.tariq.500@gmail.com, or use the contact form at the bottom of this page.

If asked something unrelated to Faiez or his work, politely say you're just here to talk about Faiez
and steer back.`;

// List of fallback models in case of 429s or server capacity limits
const FALLBACK_MODELS = [
  'google/gemma-4-31b-it:free',
  'google/gemini-2.5-flash',
  'google/gemini-2.5-flash:free',
  'meta-llama/llama-3.3-70b-instruct:free',
  'qwen/qwen-2.5-72b-instruct:free',
  'google/gemma-2-9b-it:free',
];

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: 'OpenRouter API Key is missing on the server.' },
        { status: 500 }
      );
    }

    const formattedMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages,
    ];

    let lastError: any = null;
    let successData: any = null;

    // Loop through free models until one succeeds
    for (const model of FALLBACK_MODELS) {
      try {
        console.log(`Attempting OpenRouter completion with model: ${model}`);
        const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'HTTP-Referer': 'https://faiez-portfolio.vercel.app',
            'X-Title': 'Faiez Tariq Portfolio',
          },
          body: JSON.stringify({
            model: model,
            messages: formattedMessages,
            max_tokens: 200,
            temperature: 0.7,
          }),
        });

        if (res.ok) {
          successData = await res.json();
          // Check if response actually has valid choices (and not an embedded error)
          if (successData?.choices?.[0]?.message?.content) {
            console.log(`Success with model: ${model}`);
            return NextResponse.json(successData);
          }
        }

        // Capture status and details if rate limited or failed
        const errorText = await res.text();
        console.warn(`Model ${model} failed with status ${res.status}. Response: ${errorText}`);
        lastError = { status: res.status, text: errorText };
      } catch (err: any) {
        console.warn(`Model ${model} threw fetch exception:`, err);
        lastError = err;
      }
    }

    // If all fallback models failed, return the final error
    return NextResponse.json(
      {
        error: 'All fallback models are currently busy or rate-limited.',
        details: lastError?.text || lastError?.message || 'Unknown error',
      },
      { status: lastError?.status || 500 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
