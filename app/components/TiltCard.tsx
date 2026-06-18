'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { ExternalLink } from 'lucide-react';
import { Github } from './Icons';

// Dynamically import the WebGL Canvas with SSR disabled to prevent Node compilation errors
const Mini3DCanvas = dynamic(() => import('./Mini3DCanvas'), { ssr: false });

interface TiltCardProps {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  accentColor: string;
  index: number;
  theme: string;
}

export default function TiltCard({
  title,
  description,
  tags,
  liveUrl,
  githubUrl,
  accentColor,
  index,
  theme,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCoords({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setCoords({ x: 0, y: 0 });
  };

  const tiltX = -coords.y * 15; // Max 15 degree rotation
  const tiltY = coords.x * 15;  // Max 15 degree rotation
  const transformStyle =
    !isMobile && isHovering
      ? `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`
      : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';

  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: transformStyle,
          transition: isHovering ? 'none' : 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
        }}
        className={`relative h-full flex flex-col justify-between p-6 rounded-2xl overflow-hidden glass-card cursor-pointer select-none min-h-[320px] ${
          isDark ? 'glass-card-dark hover:bg-white/[0.05]' : 'glass-card-light hover:shadow-lg'
        }`}
      >
        {/* Hover Radial Glow Border Effect */}
        {isDark ? (
          <div
            className="absolute inset-0 -z-10 rounded-2xl opacity-0 hover:opacity-20 transition-opacity duration-300 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${((coords.x + 0.5) * 100).toFixed(0)}% ${((coords.y + 0.5) * 100).toFixed(0)}%, ${accentColor}, transparent 60%)`,
              border: `1.5px solid ${accentColor}40`,
            }}
          />
        ) : (
          <div
            className="absolute inset-0 -z-10 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              boxShadow: `0 15px 35px -5px ${accentColor}25`,
              border: `1.5px solid ${accentColor}50`,
            }}
          />
        )}

        {/* Top Section */}
        <div className="flex-1 pr-14 relative">
          {/* Mini Canvas for 3D Accents */}
          {mounted && !isMobile && (
            <Mini3DCanvas accentColor={accentColor} index={index} />
          )}

          {/* Project Title */}
          <h3 className="text-xl font-bold tracking-tight mb-2 text-primary">
            {title}
          </h3>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                style={{ backgroundColor: `${accentColor}12`, color: accentColor }}
                className="text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-md border border-transparent"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-sm text-muted leading-relaxed mb-6">
            {description}
          </p>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/5 dark:border-white/5">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl text-white shadow-sm transition-transform active:scale-95 z-20"
              style={{
                background: `linear-gradient(135deg, ${accentColor}, ${accentColor}CC)`,
              }}
            >
              Live Demo <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-xs text-muted/50 font-medium italic">Internal Codebase</span>
          )}

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl border border-transparent transition-all duration-200 z-20"
              style={{
                borderColor: `${accentColor}20`,
                backgroundColor: `${accentColor}08`,
                color: accentColor,
              }}
              aria-label="GitHub Repository"
            >
              <Github className="h-4 w-4 transition-transform hover:scale-110" />
            </a>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
