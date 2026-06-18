'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Send, Volume2, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';

type OrbState = 'inactive' | 'greeting' | 'idle' | 'listening' | 'thinking' | 'speaking' | 'error';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const getLocalFallbackResponse = (query: string): string => {
  const q = query.toLowerCase();
  
  if (q.includes('neurohire')) {
    return "NeuroHire is Faiez's Final Year Project—an AI-powered recruitment platform. It leverages LangChain and LangGraph for multi-agent resume screening, along with MediaPipe for candidate proctoring.";
  }
  if (q.includes('medical') || q.includes('rag') || q.includes('vector')) {
    return "Faiez built a Medical RAG Chatbot. It is a stateful multi-turn medical question-answering system using LangChain, LangGraph, and a vector database to provide verified, grounded answers.";
  }
  if (q.includes('secure') || q.includes('neurosecure') || q.includes('webcam') || q.includes('extension') || q.includes('face')) {
    return "NeuroSecure is a Chrome extension developed by Faiez that detects unauthorized webcam users. It uses MediaPipe and face-api.js to process AES-GCM encrypted face embeddings locally on the device.";
  }
  if (q.includes('translator') || q.includes('urdu') || q.includes('translation')) {
    return "Faiez created a Roman Urdu to English Neural Translator. It uses a PyTorch Seq2Seq model and is served via a Dockerized FastAPI inference pipeline.";
  }
  if (q.includes('generative') || q.includes('gan') || q.includes('kaggle') || q.includes('pix2pix')) {
    return "In Generative AI, Faiez has researched and implemented GANs, CycleGAN, Pix2Pix, image captioning, and Masked Autoencoders using Kaggle dual-GPU notebooks.";
  }
  if (q.includes('pos') || q.includes('point of sale') || q.includes('retail')) {
    return "Faiez built a Desktop Point of Sale system. It is a retail system with inventory management and sales reporting built in C++ and Windows Forms.";
  }
  if (q.includes('dictionary') || q.includes('trie')) {
    return "He built a High-Performance Dictionary App in C++ using a Trie data structure. It features O(L) lookup times, autocomplete suggestions, and prefix search.";
  }
  if (q.includes('experience') || q.includes('work') || q.includes('job') || q.includes('intern') || q.includes('brickclay') || q.includes('rozmarah') || q.includes('ta ') || q.includes('teaching assistant')) {
    return "Faiez has worked as a Full-Stack Freelancer on the Rozmarah Bakery e-commerce app (MERN), a Backend Intern at Brickclay (ASP.NET & SQL Server), and a Teaching Assistant at FAST-NUCES for Object Oriented Programming and Theory of Automata.";
  }
  if (q.includes('skills') || q.includes('tech') || q.includes('languages') || q.includes('framework') || q.includes('code') || q.includes('programming')) {
    return "Faiez's skills include C++, Python, JavaScript, and C#. He builds web apps with React, Next.js, Node.js, FastAPI, and ASP.NET. For AI/ML, he uses PyTorch, LangChain, LangGraph, and MediaPipe. He works with MongoDB, PostgreSQL, Supabase, and Docker.";
  }
  if (q.includes('education') || q.includes('university') || q.includes('fast') || q.includes('nuces') || q.includes('college') || q.includes('gpa') || q.includes('grades')) {
    return "Faiez is pursuing a Bachelor of Science in Computer Science at FAST-NUCES (2022-2026) with a CGPA of 3.4 out of 4.0, earning Dean's List honors 4 times. He completed FSc Pre-Engineering at Punjab College Lahore with 94.2%.";
  }
  if (q.includes('resume') || q.includes('cv') || q.includes('download') || q.includes('pdf')) {
    return "You can view and download Faiez's resume directly from the Resume section of this page. The PDF shows his full educational background, projects, and work history.";
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('mail') || q.includes('reach') || q.includes('hire') || q.includes('message') || q.includes('whatsapp') || q.includes('number')) {
    return "You can reach Faiez via WhatsApp at +92 326 613 34300, via email at faiez.tariq.500@gmail.com, or by using the contact form at the bottom of this page.";
  }
  if (q.includes('who is') || q.includes('who are you') || q.includes('name') || q.includes('about') || q.includes('introduce')) {
    return "I am Faiez Tariq's AI assistant. Faiez is a Software Engineer specializing in Full-Stack & AI/ML, and a senior BSCS student at FAST-NUCES graduating in June 2026.";
  }
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return "Hello! I can answer any questions you have about Faiez Tariq's technical skills, experience, projects, or education. What would you like to discuss?";
  }
  
  return "I am Faiez's AI assistant. I can describe his final year project NeuroHire, his internships, BSCS at FAST-NUCES, or his web & AI skills. Feel free to ask about any of these!";
};

export default function VoiceAgentOrb({ theme }: { theme: string }) {
  const [orbState, setOrbState] = useState<OrbState>('inactive');
  const [transcript, setTranscript] = useState<string>('');
  const [responseHtml, setResponseHtml] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [inputText, setInputText] = useState<string>('');
  const [isSRSupported, setIsSRSupported] = useState<boolean>(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const GREETING_TEXT = "Hi there! I am Faiez Tariq's AI assistant. I can answer questions about his experience as a developer, his AI and Machine Learning skills, fast-nuces academics, or final year projects. What would you like to know?";

  // Initialize Speech capabilities
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check MediaRecorder and audio input support
    const isVoiceInputSupported = !!(
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function' &&
      window.MediaRecorder
    );
    setIsSRSupported(isVoiceInputSupported);

    // Populate native TTS voices as backup fallback
    if (window.speechSynthesis) {
      const updateVoices = () => {
        setVoices(window.speechSynthesis.getVoices());
      };
      window.speechSynthesis.onvoiceschanged = updateVoices;
      updateVoices();
    }

    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
      }
    };
  }, []);

  // Scroll to bottom of chat container and viewport
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    
    if (orbState !== 'inactive') {
      const timer = setTimeout(() => {
        const element = panelRef.current;
        if (element) {
          const yOffset = -120; // 120px offset to keep the glass navbar clear
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [messages, orbState, transcript, responseHtml]);

  const startListening = async () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
    }
    
    setErrorMessage('');
    setTranscript('Requesting microphone access...');
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Determine format support (prefer webm, fallback to mp4 for iOS, otherwise let browser decide)
      let mimeType = 'audio/webm';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'audio/mp4';
      }
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = ''; // Let browser decide
      }
      
      const options = mimeType ? { mimeType } : undefined;
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstart = () => {
        setOrbState('listening');
        setTranscript('Listening... Tap the orb again to submit.');
      };
      
      mediaRecorder.onstop = async () => {
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop());
        
        setOrbState('thinking');
        setTranscript('Transcribing audio...');
        
        try {
          const audioBlob = new Blob(audioChunksRef.current, { type: mimeType || 'audio/webm' });
          if (audioBlob.size < 2000) {
            setTranscript('');
            setOrbState('idle');
            setErrorMessage('Audio clip too short or silent. Please try again.');
            return;
          }
          
          const formData = new FormData();
          let ext = 'webm';
          if (mimeType.includes('mp4')) ext = 'mp4';
          else if (mimeType.includes('ogg')) ext = 'ogg';
          else if (mimeType.includes('wav')) ext = 'wav';
          
          formData.append('file', audioBlob, `audio.${ext}`);
          formData.append('format', ext);
          
          const response = await fetch('/api/transcribe', {
            method: 'POST',
            body: formData,
          });
          
          if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData?.error || 'Transcription API error');
          }
          
          const data = await response.json();
          const speechText = data.text;
          
          if (speechText && speechText.trim()) {
            setTranscript(`You said: "${speechText}"`);
            handleUserQuery(speechText);
          } else {
            setOrbState('idle');
            setTranscript('');
            setErrorMessage("I couldn't understand the speech. Please try typing below.");
            setTimeout(() => {
              inputRef.current?.focus();
            }, 100);
          }
        } catch (err: any) {
          console.error('Transcription failed:', err);
          setOrbState('idle');
          setTranscript('');
          setErrorMessage(err?.message || 'Speech recognition error. Please try typing your question below.');
          setTimeout(() => {
            inputRef.current?.focus();
          }, 100);
        }
      };
      
      mediaRecorder.start();
      
      // Auto-stop after 10 seconds to avoid giant payloads
      setTimeout(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
          stopListening();
        }
      }, 10000);
      
    } catch (err: any) {
      console.error('Failed to get user media:', err);
      setOrbState('idle');
      setTranscript('');
      setErrorMessage('Microphone access is denied or unsupported. Try typing your message.');
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };

  const stopListening = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  };

  const speak = async (text: string, callback?: () => void) => {
    if (typeof window === 'undefined') {
      if (callback) callback();
      return;
    }

    // Cancel any ongoing speech or audio playback
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current = null;
    }

    // Clean up text for speech synthesis (remove markdown markers)
    const cleanedText = text.replace(/[*#_`~]/g, '');

    // Native fallback voice generator
    const speakNativeFallback = () => {
      if (!window.speechSynthesis) {
        if (callback) callback();
        return;
      }
      
      const utterance = new SpeechSynthesisUtterance(cleanedText);
      
      // Choose a high-quality voice if possible
      const preferredVoice = voices.find(
        (v) =>
          v.name.includes('Google') ||
          v.name.includes('Natural') ||
          v.name.includes('Neural') ||
          v.name.includes('Online')
      ) || voices[0];

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onstart = () => {
        setOrbState('speaking');
      };

      utterance.onend = () => {
        setOrbState('idle');
        if (callback) callback();
      };

      utterance.onerror = (e) => {
        console.error('Native speech synthesis error:', e);
        setOrbState('idle');
        if (callback) callback();
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    };

    // Try ElevenLabs Text-to-Speech via our API route
    try {
      setOrbState('thinking');
      const response = await fetch('/api/speak', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: cleanedText }),
      });

      if (!response.ok) {
        throw new Error('ElevenLabs TTS route returned an error');
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audioPlayerRef.current = audio;

      audio.onplay = () => {
        setOrbState('speaking');
      };

      audio.onended = () => {
        setOrbState('idle');
        URL.revokeObjectURL(audioUrl);
        if (callback) callback();
      };

      audio.onerror = (e) => {
        console.warn('ElevenLabs audio playback failed, falling back to native TTS:', e);
        URL.revokeObjectURL(audioUrl);
        speakNativeFallback();
      };

      await audio.play();
    } catch (err) {
      console.warn('ElevenLabs TTS failed, falling back to native browser speech synthesis:', err);
      speakNativeFallback();
    }
  };

  const triggerGreeting = () => {
    setOrbState('greeting');
    speak(GREETING_TEXT);
  };

  const handleUserQuery = async (queryText: string) => {
    if (!queryText.trim()) return;

    // Prevent double requests if already thinking
    if (orbState === 'thinking') {
      console.warn('Agent is already processing a query.');
      return;
    }

    setOrbState('thinking');
    setTranscript(`Thinking about: "${queryText}"`);

    const updatedMessages = [...messages, { role: 'user' as const, content: queryText }];
    setMessages(updatedMessages);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (response.status === 429) {
        console.warn('Server rate limit hit. Triggering local backup brain.');
        const reply = getLocalFallbackResponse(queryText);
        setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
        setResponseHtml(reply);
        speak(reply);
        return;
      }

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData?.error || errData?.details || 'Server communication error');
      }

      const data = await response.json();
      const reply = data?.choices?.[0]?.message?.content || "I couldn't generate a response. Please try again.";

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      setResponseHtml(reply);
      speak(reply);
    } catch (err: any) {
      console.warn('Network or server error. Triggering local backup brain:', err);
      const reply = getLocalFallbackResponse(queryText);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      setResponseHtml(reply);
      speak(reply);
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const query = inputText;
    setInputText('');
    setTranscript(`You typed: "${query}"`);
    handleUserQuery(query);
  };

  const renderOrbGlow = () => {
    switch (orbState) {
      case 'listening':
        return 'from-cyan-400 via-emerald-400 to-indigo-500 scale-110 shadow-[0_0_50px_20px_rgba(34,211,238,0.4)]';
      case 'thinking':
        return 'from-violet-500 via-fuchsia-500 to-cyan-500 animate-spin scale-105 shadow-[0_0_40px_15px_rgba(167,139,250,0.3)]';
      case 'speaking':
        return 'from-accent-from via-violet-400 to-accent-to animate-pulse-slow scale-105 shadow-[0_0_55px_20px_rgba(110,91,255,0.4)]';
      case 'error':
        return 'from-red-500 via-rose-500 to-orange-500 shadow-[0_0_40px_15px_rgba(239,68,68,0.3)]';
      case 'greeting':
        return 'from-accent-from via-pink-500 to-accent-to animate-pulse-slow shadow-[0_0_40px_15px_rgba(110,91,255,0.3)]';
      case 'idle':
        return 'from-accent-from via-indigo-500 to-accent-to animate-pulse-slow shadow-[0_0_35px_10px_rgba(110,91,255,0.2)]';
      default:
        return 'from-gray-600 to-gray-800 scale-100 hover:scale-105 hover:from-accent-from hover:to-accent-to shadow-md';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 w-full max-w-xl mx-auto z-20">
      {/* Orb container */}
      <div className="relative flex items-center justify-center h-48 w-48 select-none">
        {/* Pulsing ring wrapper */}
        <div
          className={`absolute inset-0 rounded-full bg-gradient-to-tr blur-xl opacity-75 transition-all duration-700 ${
            orbState === 'inactive' ? 'opacity-35 scale-95' : 'opacity-100'
          }`}
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(110,91,255,0.3) 0%, rgba(34,211,238,0) 70%)'
              : 'radial-gradient(circle, rgba(110,91,255,0.15) 0%, rgba(34,211,238,0) 70%)',
          }}
        />

        {/* Central Orb Element */}
        <button
          onClick={
            orbState === 'inactive'
              ? triggerGreeting
              : orbState === 'listening'
              ? stopListening
              : startListening
          }
          className={`relative h-36 w-36 rounded-full bg-gradient-to-tr p-[2px] transition-all duration-500 ease-out focus:outline-none flex items-center justify-center ${renderOrbGlow()}`}
          aria-label="Interactive AI Agent Orb"
        >
          {/* Internal core */}
          <div
            className={`h-full w-full rounded-full flex flex-col items-center justify-center transition-colors duration-500 ${
              isDark ? 'bg-base' : 'bg-white'
            }`}
          >
            {orbState === 'inactive' && (
              <div className="text-center p-4">
                <Sparkles className="h-7 w-7 mx-auto mb-1 text-accent-from animate-pulse" />
                <span className="text-[11px] font-bold tracking-wider uppercase text-accent-to">
                  Start Agent
                </span>
              </div>
            )}

            {orbState === 'greeting' && (
              <div className="text-center">
                <Volume2 className="h-8 w-8 mx-auto text-accent-from animate-bounce" />
                <span className="text-[10px] font-semibold tracking-widest uppercase text-muted block mt-1">
                  Greeting
                </span>
              </div>
            )}

            {orbState === 'idle' && (
              <div className="text-center">
                <Mic className="h-8 w-8 mx-auto text-accent-from hover:text-accent-to transition-colors" />
                <span className="text-[10px] font-bold tracking-widest uppercase text-muted block mt-1">
                  Tap to Ask
                </span>
              </div>
            )}

            {orbState === 'listening' && (
              <div className="text-center">
                <div className="relative flex items-center justify-center h-8 w-8 mx-auto">
                  <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-60" />
                  <Mic className="h-8 w-8 text-cyan-400 z-10" />
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-cyan-400 block mt-2 animate-pulse">
                  Listening
                </span>
              </div>
            )}

            {orbState === 'thinking' && (
              <div className="text-center">
                <RefreshCw className="h-8 w-8 mx-auto text-violet-400 animate-spin" />
                <span className="text-[10px] font-bold tracking-widest uppercase text-violet-400 block mt-1">
                  Thinking
                </span>
              </div>
            )}

            {orbState === 'speaking' && (
              <div className="text-center">
                <Volume2 className="h-8 w-8 mx-auto text-accent-to animate-pulse" />
                <span className="text-[10px] font-bold tracking-widest uppercase text-accent-to block mt-1">
                  Speaking
                </span>
              </div>
            )}

            {orbState === 'error' && (
              <div className="text-center p-3">
                <AlertCircle className="h-8 w-8 mx-auto text-red-500" />
                <span className="text-[9px] font-bold tracking-widest uppercase text-red-500 block mt-1 leading-tight">
                  Error Occurred
                </span>
              </div>
            )}
          </div>
        </button>
      </div>

      {/* Helper prompt below orb */}
      <div className="text-center">
        {orbState === 'inactive' ? (
          <p className="text-sm font-semibold tracking-wide text-accent-from animate-pulse">
            ✨ Tap the orb to hear a greeting!
          </p>
        ) : orbState === 'idle' ? (
          <p className="text-xs text-muted">
            {isSRSupported ? 'Tap the orb and ask: "Tell me about NeuroHire" or "What are his skills?"' : 'Type your question below'}
          </p>
        ) : null}
      </div>

      {/* Transcript & Response Panel */}
      <div
        ref={panelRef}
        className={`w-full p-4 rounded-xl border transition-all duration-300 ${
          orbState === 'inactive' ? 'opacity-0 h-0 pointer-events-none overflow-hidden p-0' : 'opacity-100'
        } ${
          isDark
            ? 'bg-white/5 border-white/10 text-white/90 shadow-2xl'
            : 'bg-white border-black/10 text-black/90 shadow-md'
        }`}
      >
        <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-accent-to border-b border-black/5 dark:border-white/5 pb-2">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Conversational Agent Chat</span>
        </div>

        {/* Scrollable messages container */}
        <div className="space-y-3 max-h-48 overflow-y-auto mb-2 pr-1 scrollbar-thin scrollbar-thumb-gray-600">
          {/* Greeting message (always visible once active) */}
          <div className="flex flex-col space-y-1 items-start">
            <span className="text-[10px] font-bold text-accent-from">Agent</span>
            <p className={`text-sm leading-relaxed p-2.5 rounded-xl border ${
              isDark ? 'bg-white/5 border-white/5 text-gray-200' : 'bg-black/[0.02] border-black/5 text-gray-800'
            }`}>
              {GREETING_TEXT}
            </p>
          </div>

          {/* Chat history */}
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex flex-col space-y-1 ${
                m.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <span
                className={`text-[10px] font-bold ${
                  m.role === 'user' ? 'text-accent-to' : 'text-accent-from'
                }`}
              >
                {m.role === 'user' ? 'You' : 'Agent'}
              </span>
              <p
                className={`text-sm leading-relaxed p-2.5 rounded-xl border max-w-[85%] ${
                  m.role === 'user'
                    ? isDark
                      ? 'bg-accent-to/10 border-accent-to/20 text-cyan-200'
                      : 'bg-accent-to/5 border-accent-to/15 text-cyan-900'
                    : isDark
                    ? 'bg-white/5 border-white/5 text-gray-200'
                    : 'bg-black/[0.02] border-black/5 text-gray-800'
                }`}
              >
                {m.content}
              </p>
            </div>
          ))}

          {/* Active Speaking / Thinking Loader indicators inside the chat stream */}
          {orbState === 'thinking' && (
            <div className="flex flex-col space-y-1 items-start">
              <span className="text-[10px] font-bold text-violet-400">Agent</span>
              <div className="flex items-center gap-1.5 p-2.5 rounded-xl bg-violet-500/5 border border-violet-500/10 text-xs text-violet-400">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-ping" />
                <span>Formulating answer...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Interim / Current transcription notice */}
        {transcript && transcript !== 'Listening...' && !transcript.startsWith('You typed') && (
          <p className="text-xs text-muted mt-2 font-medium italic border-t border-black/5 dark:border-white/5 pt-2">
            {transcript}
          </p>
        )}

        {/* Error message */}
        {errorMessage && (
          <p className="text-xs text-red-500 font-medium mt-2 flex items-center gap-1 border-t border-black/5 dark:border-white/5 pt-2">
            <AlertCircle className="h-3.5 w-3.5" /> {errorMessage}
          </p>
        )}
      </div>

      {/* Fallback Text Input (If SpeechRecognition fails/unsupported or user prefers typing) */}
      {orbState !== 'inactive' && (
        <form onSubmit={handleTextSubmit} className="w-full flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={orbState === 'thinking' || orbState === 'speaking'}
            placeholder="Type a question about Faiez..."
            className={`flex-1 px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-accent-from transition-all duration-200 ${
              isDark
                ? 'bg-white/5 border-white/10 text-white placeholder-gray-500'
                : 'bg-white border-black/10 text-black placeholder-gray-400'
            }`}
          />
          <button
            type="submit"
            disabled={orbState === 'thinking' || orbState === 'speaking' || !inputText.trim()}
            className="p-3 rounded-xl bg-gradient-to-r from-accent-from to-accent-to text-white disabled:opacity-50 transition-transform active:scale-95 flex items-center justify-center"
            aria-label="Send text query"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>
      )}
    </div>
  );
}
