'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Download,
  FileText,
  Award,
  Briefcase,
  GraduationCap,
  Code,
  Sparkles,
  Terminal,
  Database,
  Cpu,
  Layers,
  Wrench,
  ChevronRight,
  Send,
  CheckCircle,
} from 'lucide-react';
import { Github, Linkedin } from './components/Icons';

// Components
import Navbar from './components/Navbar';
import HeroBackground from './components/HeroBackground';
import TiltCard from './components/TiltCard';

// Dynamically import 3D Shapes with SSR disabled
const Floating3DShapes = dynamic(() => import('./components/Floating3DShapes'), { ssr: false });
const VoiceAgentOrb = dynamic(() => import('./components/VoiceAgentOrb'), { ssr: false });

export default function Home() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const themeStr = mounted ? resolvedTheme || 'dark' : 'dark';
  const isDark = themeStr === 'dark';

  const skillCategories = [
    {
      title: 'Languages',
      icon: <Terminal className="h-5 w-5 text-violet-500" />,
      skills: ['C++', 'Python', 'JavaScript', 'C#'],
    },
    {
      title: 'Web & Backend',
      icon: <Code className="h-5 w-5 text-cyan-500" />,
      skills: ['React', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'ASP.NET', 'REST', 'GraphQL'],
    },
    {
      title: 'AI/ML',
      icon: <Cpu className="h-5 w-5 text-indigo-500" />,
      skills: ['PyTorch', 'Scikit-Learn', 'Hugging Face', 'NLP', 'Computer Vision', 'LLMs', 'LangChain', 'LangGraph', 'n8n', 'MediaPipe'],
    },
    {
      title: 'Databases',
      icon: <Database className="h-5 w-5 text-teal-500" />,
      skills: ['MongoDB', 'SQL Server', 'PostgreSQL', 'Neon DB', 'Supabase', 'Oracle'],
    },
    {
      title: 'Cloud & DevOps',
      icon: <Layers className="h-5 w-5 text-emerald-500" />,
      skills: ['Docker', 'AWS', 'Git/GitHub', 'CI/CD'],
    },
    {
      title: 'Tools',
      icon: <Wrench className="h-5 w-5 text-pink-500" />,
      skills: ['VS Code', 'Postman', 'Figma', 'Kaggle'],
    },
  ];

  const experiences = [
    {
      role: 'Full-Stack Developer (Freelance)',
      company: 'Rozmarah Bakery App',
      period: 'Jan 2025 – Present',
      description: 'Architecting and building a production-grade e-commerce application using the MERN stack. Features real-time order tracking, complex shopping workflows, and highly secure JWT and bcrypt authentications.',
    },
    {
      role: 'Backend Developer Intern',
      company: 'Brickclay, Faisalabad',
      period: 'Jul – Aug 2024',
      description: 'Engineered backend microservices for an enterprise Human Resource Management System using ASP.NET. Optimized relational SQL Server queries, significantly boosting indexing and execution speeds for large-scale employee profiles.',
    },
    {
      role: 'Teaching Assistant — OOP (C++)',
      company: 'FAST-NUCES',
      period: '2 Academic Years',
      description: 'Mentored over 100 undergraduate computer science students in Object-Oriented Programming principles. Conducted weekly lab evaluations, designed code grading scripts, and ran debug tutoring sessions.',
    },
    {
      role: 'Teaching Assistant — Programming & Automata',
      company: 'FAST-NUCES',
      period: '1 Academic Year',
      description: 'Assisted senior professors in grading, course outline planning, and lecturing core concepts in Programming Fundamentals and Theory of Automata.',
    },
  ];

  const projects = [
    {
      id: 1,
      title: 'NeuroHire',
      description: 'AI-powered recruitment platform with LangChain/LangGraph multi-agent resume screening, NLP parsing, and MediaPipe proctoring. Deployed as Final Year Project.',
      tags: ['FastAPI', 'LangChain', 'LangGraph', 'MediaPipe', 'NLP', 'Python'],
      liveUrl: '',
      githubUrl: 'https://github.com',
      accentColor: '#6E5BFF',
    },
    {
      id: 2,
      title: 'Medical RAG Chatbot',
      description: 'Stateful multi-turn medical Q&A system using Retrieval-Augmented Generation, LangGraph, and a vector database for grounded, medical-grade verified answers.',
      tags: ['LangChain', 'LangGraph', 'RAG', 'Vector DB', 'Python'],
      liveUrl: '',
      githubUrl: 'https://github.com',
      accentColor: '#22D3EE',
    },
    {
      id: 3,
      title: 'NeuroSecure',
      description: 'Chrome extension that detects unauthorized webcam users using MediaPipe + face-api.js, with local on-device AES-GCM encrypted face embeddings.',
      tags: ['Chrome Extension', 'MediaPipe', 'face-api.js', 'AES-GCM', 'JavaScript'],
      liveUrl: '',
      githubUrl: 'https://github.com',
      accentColor: '#A78BFA',
    },
    {
      id: 4,
      title: 'Roman Urdu → English Translator',
      description: 'Neural machine translation using a custom PyTorch Seq2Seq encoder-decoder model, served via a Dockerized FastAPI inference API.',
      tags: ['PyTorch', 'Seq2Seq', 'FastAPI', 'Docker', 'Python'],
      liveUrl: '',
      githubUrl: 'https://github.com',
      accentColor: '#34D399',
    },
    {
      id: 5,
      title: 'Generative AI Research',
      description: 'Implemented GANs, CycleGAN, Pix2Pix, image captioning networks, and Masked Autoencoders on Kaggle dual-GPU instances.',
      tags: ['PyTorch', 'GAN', 'CycleGAN', 'Pix2Pix', 'Kaggle'],
      liveUrl: '',
      githubUrl: 'https://github.com',
      accentColor: '#F59E0B',
    },
    {
      id: 6,
      title: 'Desktop POS System',
      description: 'Full-featured retail point-of-sale system with inventory management and sales analytics, built in C++/Windows Forms.',
      tags: ['C++', 'Windows Forms', '.NET'],
      liveUrl: '',
      githubUrl: 'https://github.com',
      accentColor: '#EC4899',
    },
    {
      id: 7,
      title: 'High-Performance Dictionary App',
      description: 'C++ Trie-based dictionary with O(L) lookup time, auto-complete recommendations, and prefix search heuristics.',
      tags: ['C++', 'Trie', 'Data Structures', 'Algorithms'],
      liveUrl: '',
      githubUrl: 'https://github.com',
      accentColor: '#6EE7B7',
    },
  ];

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get('name'),
      email: data.get('email'),
      message: data.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        setFormSubmitted(true);
        form.reset();
      } else {
        // Fallback to mailto
        triggerMailtoFallback(data);
      }
    } catch (err) {
      console.error('Contact form submission failed, falling back to mailto:', err);
      // Fallback to mailto
      triggerMailtoFallback(data);
    }
  };

  const triggerMailtoFallback = (formData: FormData) => {
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:faiez.tariq.500@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-20 overflow-hidden"
      >
        <HeroBackground theme={themeStr} />
        
        {/* Floating 3D canvas Shapes */}
        {mounted && <Floating3DShapes theme={themeStr} />}

        {/* Hero Copy & Voice AI Agent */}
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
          
          {/* Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-from/20 bg-accent-from/5 text-xs font-semibold text-accent-to tracking-wide uppercase"
            >
              <Sparkles className="h-4 w-4 animate-spin-slow" />
              <span>Available for full-time roles</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-none text-primary"
            >
              Hi, I'm Faiez — <br />
              <span className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent">
                I build with AI
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-muted max-w-xl mx-auto lg:mx-0 font-medium"
            >
              Full-Stack & AI/ML Engineer turning complex datasets and machine learning papers into highly scalable, intelligent products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-accent-from to-accent-to text-white font-bold text-sm shadow-lg hover:shadow-accent-from/25 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                Let's Connect
              </a>
              <a
                href="#about"
                className={`px-6 py-3 rounded-xl border font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
                  isDark
                    ? 'border-white/10 bg-white/5 hover:bg-white/10 text-white'
                    : 'border-black/10 bg-black/5 hover:bg-black/10 text-black'
                }`}
              >
                Learn More
              </a>
            </motion.div>
          </div>

          {/* Voice AI Agent Orb Column */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full flex justify-center"
            >
              <VoiceAgentOrb theme={themeStr} />
            </motion.div>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 border-t border-black/5 dark:border-white/5 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            
            {/* Image container */}
            <div className="md:col-span-5 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Accent border ring */}
                <div
                  className={`absolute -inset-2.5 rounded-2xl bg-gradient-to-tr from-accent-from to-accent-to opacity-60 blur-md ${
                    isDark ? 'ring-2 ring-violet-500/60' : 'ring-2 ring-cyan-500/60 shadow-xl'
                  }`}
                />
                
                {/* Main Profile Image */}
                <div className="relative h-64 w-64 md:h-80 md:w-80 rounded-xl overflow-hidden bg-base border-2 border-white/10">
                  <img
                    src="/assets/profile.jpg"
                    alt="Faiez Tariq"
                    className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>

            {/* Profile Bio */}
            <div className="md:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-accent-to uppercase tracking-wider">About Me</span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Faiez Tariq</h2>
              </div>

              <div className="text-muted space-y-4 text-base leading-relaxed">
                <p>
                  I am a passionate software engineer specialising in full-stack architectures and machine learning systems. Currently, I am in my final year pursuing a Bachelor of Science in Computer Science at <span className="text-primary font-semibold">FAST-NUCES</span>, where I have maintained a 3.4/4.0 CGPA and earned a spot on the Dean's List for four consecutive semesters.
                </p>
                <p>
                  My engineering philosophy is rooted in building intelligent, performance-optimized tools that address real-world workflows. From building multi-agent AI resume screening systems to low-latency neural translation pipelines, I thrive on writing clean, scalable codebase environments.
                </p>
              </div>

              {/* Talk to AI CTA */}
              <div className="pt-2">
                <a
                  href="#hero"
                  className="inline-flex items-center gap-2 text-sm font-bold text-accent-from hover:text-accent-to transition-colors"
                >
                  Talk to my AI agent <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 border-t border-black/5 dark:border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-accent-to uppercase tracking-wider">Core Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Technical Toolbelt</h2>
            <p className="text-sm text-muted">
              A breakdown of languages, backend architectures, datasets, databases, and tools I use on a daily basis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, catIdx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.05 }}
                className={`p-6 rounded-2xl border ${
                  isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/10 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-black/5 dark:bg-white/5">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold tracking-tight">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`text-xs px-3 py-1 rounded-lg font-medium border ${
                        isDark
                          ? 'bg-white/[0.02] border-white/5 text-gray-300'
                          : 'bg-black/[0.02] border-black/5 text-gray-700'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-4 border-t border-black/5 dark:border-white/5 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-accent-to uppercase tracking-wider">Milestones</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Professional Experience</h2>
            <p className="text-sm text-muted">
              My software engineering journey through freelance builds, industry internships, and academic assistant roles.
            </p>
          </div>

          {/* Timeline Grid */}
          <div className="relative border-l-2 border-black/10 dark:border-white/10 max-w-3xl mx-auto pl-6 sm:pl-8 space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Dot */}
                <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 h-6 w-6 rounded-full border-4 border-base bg-accent-from flex items-center justify-center shadow-lg" />

                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="text-xl font-bold tracking-tight text-primary">{exp.role}</h3>
                    <span className="text-xs font-bold text-accent-to uppercase bg-accent-to/10 px-2.5 py-1 rounded-md max-w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-accent-from">{exp.company}</h4>
                  <p className="text-sm text-muted leading-relaxed pt-2">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 border-t border-black/5 dark:border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-accent-to uppercase tracking-wider">Selected Works</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">3D Interactive Projects</h2>
            <p className="text-sm text-muted">
              Hover over the cards to experience real-time 3D tilt interaction. Each project features custom 3D geometric accents.
            </p>
          </div>

          {/* Staggered Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj, idx) => (
              <TiltCard
                key={proj.id}
                title={proj.title}
                description={proj.description}
                tags={proj.tags}
                liveUrl={proj.liveUrl}
                githubUrl={proj.githubUrl}
                accentColor={proj.accentColor}
                index={idx}
                theme={themeStr}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section id="education" className="py-24 px-4 border-t border-black/5 dark:border-white/5 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-accent-to uppercase tracking-wider">Knowledge Base</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Education & Honors</h2>
            <p className="text-sm text-muted">
              Academics, key milestones, and verified industry course completions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* FAST-NUCES Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-6 rounded-2xl border ${
                isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/10 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="h-6 w-6 text-accent-from" />
                <div>
                  <h3 className="text-lg font-bold tracking-tight">FAST-NUCES</h3>
                  <span className="text-xs text-muted">BS in Computer Science · 2022 – 2026</span>
                </div>
              </div>
              <ul className="text-sm text-muted space-y-2 leading-relaxed list-disc list-inside">
                <li>CGPA: <strong className="text-primary font-semibold">3.4 / 4.0</strong></li>
                <li>Awarded Dean's List Honors for 4 consecutive semesters.</li>
                <li>Specialized focus on Machine Learning, NLP, Distributed Databases, and Algorithms.</li>
              </ul>
            </motion.div>

            {/* PGC Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`p-6 rounded-2xl border ${
                isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/10 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="h-6 w-6 text-accent-to" />
                <div>
                  <h3 className="text-lg font-bold tracking-tight">Punjab College Lahore</h3>
                  <span className="text-xs text-muted">FSc Pre-Engineering · 2019 – 2021</span>
                </div>
              </div>
              <ul className="text-sm text-muted space-y-2 leading-relaxed list-disc list-inside">
                <li>Score: <strong className="text-primary font-semibold">94.2%</strong> (Overall High-Achiever)</li>
                <li>Solid foundation in higher-level Calculus, Statistics, and Physics mechanics.</li>
              </ul>
            </motion.div>
          </div>

          {/* Certifications Row */}
          <div className="mt-12 text-center max-w-xl mx-auto space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted flex items-center justify-center gap-2">
              <Award className="h-4 w-4 text-yellow-500" />
              Certifications & Honors
            </h3>
            <div className="flex flex-wrap justify-center gap-2.5">
              {[
                'freeCodeCamp Responsive Web Design',
                'Google Machine Learning Basics',
                'Dean\'s List Honors x4',
              ].map((cert) => (
                <span
                  key={cert}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                    isDark
                      ? 'bg-white/5 border-white/10 text-gray-200'
                      : 'bg-white border-black/10 text-gray-800'
                  }`}
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-24 px-4 border-t border-black/5 dark:border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold text-accent-to uppercase tracking-wider">Curriculum Vitae</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Professional Resume</h2>
            <p className="text-sm text-muted">
              Read my CV inline or download a permanent PDF copy for offline review.
            </p>
          </div>

          <div className="max-w-4xl mx-auto flex flex-col items-center space-y-6">
            {/* Desktop PDF viewer iframe */}
            <div className="hidden md:block w-full h-[650px] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-lg">
              <iframe
                src="/assets/Faiez-Tariq-CV.pdf"
                className="w-full h-full"
                title="Faiez Tariq CV"
              />
            </div>

            {/* Mobile View CV Option / Actions */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/assets/Faiez-Tariq-CV.pdf"
                download="Faiez-Tariq-CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-from to-accent-to text-white font-bold text-sm shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-transform"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>

              <a
                href="/assets/Faiez-Tariq-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`md:hidden inline-flex items-center gap-2 px-6 py-3 rounded-xl border font-bold text-sm hover:-translate-y-0.5 active:translate-y-0 transition-transform ${
                  isDark
                    ? 'border-white/10 bg-white/5 text-white'
                    : 'border-black/10 bg-black/5 text-black'
                }`}
              >
                <FileText className="h-4 w-4" /> View Full Screen
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 border-t border-black/5 dark:border-white/5 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-accent-to uppercase tracking-wider">Contact</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Get In Touch</h2>
            <p className="text-sm text-muted">
              Feel free to drop a message or reach out via email, social networks, or phone.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
            {/* Info Cards (4 columns) */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-xl font-bold tracking-tight mb-4">Contact Information</h3>
              
              <div className="space-y-4">
                {/* Email */}
                <div className={`flex items-center gap-4 p-4 rounded-xl border ${
                  isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/10'
                }`}>
                  <Mail className="h-5 w-5 text-accent-from" />
                  <div>
                    <h4 className="text-xs font-bold text-muted uppercase">Email</h4>
                    <a href="mailto:faiez.tariq.500@gmail.com" className="text-sm font-semibold hover:underline">
                      faiez.tariq.500@gmail.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className={`flex items-center gap-4 p-4 rounded-xl border ${
                  isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/10'
                }`}>
                  <Phone className="h-5 w-5 text-accent-to" />
                  <div>
                    <h4 className="text-xs font-bold text-muted uppercase">WhatsApp</h4>
                    <a href="https://wa.me/9232661334300" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:underline">
                      +92 326 613 34300
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className={`flex items-center gap-4 p-4 rounded-xl border ${
                  isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/10'
                }`}>
                  <MapPin className="h-5 w-5 text-violet-500" />
                  <div>
                    <h4 className="text-xs font-bold text-muted uppercase">Location</h4>
                    <span className="text-sm font-semibold">Faisalabad, Pakistan</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 space-y-3">
                <h4 className="text-xs font-bold text-muted uppercase tracking-wider">Social Channels</h4>
                <div className="flex gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-xl border transition-colors ${
                      isDark
                        ? 'border-white/10 bg-white/5 hover:bg-white/10 text-white'
                        : 'border-black/10 bg-black/5 hover:bg-black/10 text-black'
                    }`}
                    aria-label="GitHub Profile"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-xl border transition-colors ${
                      isDark
                        ? 'border-white/10 bg-white/5 hover:bg-white/10 text-white'
                        : 'border-black/10 bg-black/5 hover:bg-black/10 text-black'
                    }`}
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Email Form (7 columns) */}
            <div className="lg:col-span-7">
              <div className={`p-8 rounded-2xl border ${
                isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/10 shadow-sm'
              }`}>
                {formSubmitted ? (
                  <div className="text-center py-8 space-y-4">
                    <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto animate-bounce" />
                    <h3 className="text-xl font-bold tracking-tight">Message Dispatched!</h3>
                    <p className="text-sm text-muted max-w-sm mx-auto">
                      Thank you for reaching out. Faiez will review your message and reply as soon as possible.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-xs font-bold text-muted uppercase">Your Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-accent-from transition-all duration-200 ${
                            isDark
                              ? 'bg-white/5 border-white/10 text-white placeholder-gray-500'
                              : 'bg-white border-black/10 text-black placeholder-gray-400'
                          }`}
                          placeholder="John Doe"
                        />
                      </div>
                      
                      {/* Email */}
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-bold text-muted uppercase">Your Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-accent-from transition-all duration-200 ${
                            isDark
                              ? 'bg-white/5 border-white/10 text-white placeholder-gray-500'
                              : 'bg-white border-black/10 text-black placeholder-gray-400'
                          }`}
                          placeholder="johndoe@example.com"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-xs font-bold text-muted uppercase">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-accent-from transition-all duration-200 ${
                          isDark
                            ? 'bg-white/5 border-white/10 text-white placeholder-gray-500'
                            : 'bg-white border-black/10 text-black placeholder-gray-400'
                        }`}
                        placeholder="Hi Faiez, let's work on a new machine learning project together!"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-from to-accent-to text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 hover:shadow-accent-from/25 transition-all duration-300 active:scale-95 cursor-pointer"
                    >
                      <Send className="h-4 w-4" /> Dispatch Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-black/5 dark:border-white/5 text-center text-xs text-muted">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Faiez Tariq. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed with <Sparkles className="h-3.5 w-3.5 text-accent-from" /> & built with AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
