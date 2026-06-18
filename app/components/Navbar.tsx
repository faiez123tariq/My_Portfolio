'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Prevent hydration flash/mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const isDarkTheme = mounted && resolvedTheme === 'dark';

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' },
  ];

  const toggleTheme = () => {
    if (resolvedTheme === 'dark') {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav
        className={`w-full max-w-6xl rounded-2xl transition-all duration-300 glass-navbar ${
          isDarkTheme ? 'glass-navbar-dark' : 'glass-navbar-light'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-3 md:py-4">
          {/* Logo */}
          <a
            href="#hero"
            className="text-2xl font-bold tracking-tight bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent"
          >
            FT
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-accent-from duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Theme Toggle & Hamburger */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-colors ${
                isDarkTheme
                  ? 'border-white/10 hover:bg-white/5 text-yellow-400'
                  : 'border-black/10 hover:bg-black/5 text-indigo-600'
              }`}
              aria-label="Toggle theme"
            >
              {mounted ? (
                <motion.div
                  initial={false}
                  animate={{ rotate: resolvedTheme === 'dark' ? 0 : 180 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  {resolvedTheme === 'dark' ? (
                    <Sun className="h-5 w-5" />
                  ) : (
                    <Moon className="h-5 w-5" />
                  )}
                </motion.div>
              ) : (
                <div className="h-5 w-5" /> // Skeleton space during hydration
              )}
            </button>

            {/* Hamburger Button (Mobile Only) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-xl border transition-colors ${
                isDarkTheme
                  ? 'border-white/10 hover:bg-white/5'
                  : 'border-black/10 hover:bg-black/5'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-inherit overflow-hidden"
            >
              <div className="flex flex-col space-y-4 px-6 py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium transition-colors hover:text-accent-from duration-200"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
