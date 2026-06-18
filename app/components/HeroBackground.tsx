'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function HeroBackground({ theme }: { theme: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Set to true by default to prevent 404 network errors in browser console.
  // Switch to false if you upload a looping background video to public/assets/hero-bg.mp4
  const [videoError, setVideoError] = useState(true);
  const isDark = theme === 'dark';

  // Floating canvas particles animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }> = [];

    const colors = isDark
      ? ['rgba(110, 91, 255, 0.25)', 'rgba(34, 211, 238, 0.25)', 'rgba(167, 139, 250, 0.15)']
      : ['rgba(110, 91, 255, 0.12)', 'rgba(6, 182, 212, 0.12)', 'rgba(167, 139, 250, 0.08)'];

    // Generate particles
    const particleCount = Math.min(Math.floor((width * height) / 15000), 80);
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const alpha = (1 - dist / 150) * (isDark ? 0.15 : 0.08);
            ctx.strokeStyle = isDark
              ? `rgba(110, 91, 255, ${alpha})`
              : `rgba(110, 91, 255, ${alpha * 0.8})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        // Bounce boundaries
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden -z-20 bg-base">
      {/* Video Background (Attempts to load hero-bg.mp4) */}
      {!videoError && (
        <video
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoError(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-30 dark:opacity-20 transition-opacity duration-1000"
        >
          <source src="/assets/hero-bg.mp4" type="video/mp4" />
        </video>
      )}

      {/* Floating Canvas Particles - Active in background or as video fallback */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Cinematic Gradient Overlays */}
      <div
        className={`absolute inset-0 transition-colors duration-500 pointer-events-none ${
          isDark
            ? 'bg-gradient-to-b from-black/10 via-black/30 to-black/70'
            : 'bg-gradient-to-b from-white/10 via-white/20 to-white/50'
        }`}
      />
    </div>
  );
}
