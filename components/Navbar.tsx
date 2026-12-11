'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Search, FileDown, Menu, X } from 'lucide-react';

let navAudioCtx: AudioContext | null = null;
function playNavSound() {
  try {
    if (typeof window === 'undefined') return;
    if (!navAudioCtx) {
      navAudioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = navAudioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(520, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.12);
  } catch (_) {}
}

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onToggleTheme: () => void;
  isLightTheme: boolean;
  isVisible?: boolean;
}

export default function Navbar({ onOpenCommandPalette, onToggleTheme, isLightTheme, isVisible = true }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pendingSectionRef = useRef<string | null>(null);
  const pendingSectionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let frameId = 0;

    const handleScroll = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        if (pendingSectionRef.current) return;

        const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
        const scrollPosition = window.scrollY + 220;

        for (let i = sections.length - 1; i >= 0; i--) {
          const id = sections[i];
          const targetId = id === 'home' ? 'hero' : id;
          const el = document.getElementById(targetId);
          if (el && scrollPosition >= el.offsetTop) {
            setActiveSection((current) => (current === id ? current : id));
            break;
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
      if (pendingSectionTimerRef.current) clearTimeout(pendingSectionTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const navItems = [
    { name: 'Home', href: '#hero', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    pendingSectionRef.current = id;
    setActiveSection(id);
    setIsMobileMenuOpen(false);
    playNavSound();

    if (pendingSectionTimerRef.current) clearTimeout(pendingSectionTimerRef.current);
    pendingSectionTimerRef.current = setTimeout(() => {
      pendingSectionRef.current = null;
      pendingSectionTimerRef.current = null;
    }, 900);
  };

  /* ── Glass capsule style helper ── */
  const capsuleStyle: React.CSSProperties = {
    background: isLightTheme
      ? 'linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(241,245,249,0.72) 100%)'
      : 'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)',
    border: isLightTheme
      ? '1px solid rgba(255,255,255,0.95)'
      : '1px solid rgba(255,255,255,0.18)',
    boxShadow: isLightTheme
      ? '0 4px 14px rgba(148,163,184,0.2), inset 0 1px 1.5px rgba(255,255,255,1)'
      : '0 4px 18px rgba(0,0,0,0.45), inset 0 1px 1.5px rgba(255,255,255,0.28)',
    backdropFilter: 'blur(28px) saturate(1.4)',
    WebkitBackdropFilter: 'blur(28px) saturate(1.4)',
  };

  const navPillStyle: React.CSSProperties = {
    background: isLightTheme
      ? isHovered
        ? 'linear-gradient(180deg, rgba(255,255,255,0.94) 0%, rgba(241,245,249,0.88) 100%)'
        : 'linear-gradient(180deg, rgba(255,255,255,0.86) 0%, rgba(238,242,250,0.80) 100%)'
      : isHovered
      ? 'linear-gradient(180deg, rgba(18,26,48,0.82) 0%, rgba(6,9,18,0.76) 100%)'
      : 'linear-gradient(180deg, rgba(14,20,38,0.72) 0%, rgba(4,6,14,0.66) 100%)',
    backdropFilter: 'blur(40px) saturate(1.6)',
    WebkitBackdropFilter: 'blur(40px) saturate(1.6)',
    border: isLightTheme
      ? '1.5px solid rgba(255,255,255,0.96)'
      : '1px solid rgba(255,255,255,0.18)',
    boxShadow: isLightTheme
      ? '0 12px 36px -8px rgba(148,163,184,0.28), inset 0 1px 2px rgba(255,255,255,1)'
      : '0 16px 48px rgba(0,0,0,0.72), inset 0 1px 2px rgba(255,255,255,0.32)',
  };

  return (
    <header className="fixed top-5 left-0 right-0 z-[100] flex items-start justify-center px-4 pointer-events-none select-none">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : { y: -40, opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="pointer-events-auto flex items-center gap-3 w-full max-w-[960px] justify-center"
      >
        {/* ── Centered nav pill ── */}
        <motion.nav
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative hidden lg:flex items-center px-2 py-1.5 rounded-full overflow-visible transition-all duration-400"
          style={navPillStyle}
        >
          {/* Specular lens flare */}
          <div
            className="absolute top-0 left-10 w-44 h-[1.5px] pointer-events-none"
            style={{
              background: isLightTheme
                ? 'linear-gradient(90deg, transparent, rgba(255,255,255,1), rgba(186,230,253,0.95), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), rgba(125,211,252,0.7), transparent)',
              boxShadow: isLightTheme
                ? '0 0 10px rgba(255,255,255,1), 0 0 18px rgba(186,230,253,0.8)'
                : '0 0 12px rgba(255,255,255,0.9), 0 0 22px rgba(56,189,248,0.6)',
            }}
          />

          {/* Nav links */}
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-1.5 text-[13px] font-medium tracking-wide rounded-full transition-all duration-300 ${
                  isLightTheme
                    ? isActive ? 'text-[#0f172a] font-semibold' : 'text-[#475569] hover:text-[#0f172a]'
                    : isActive ? 'text-white font-semibold' : 'text-white/65 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeGlassCapsule"
                    className="absolute inset-0 rounded-full overflow-hidden"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    style={{
                      background: isLightTheme
                        ? 'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(224,242,254,0.85) 100%)'
                        : 'linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(56,189,248,0.18) 60%, rgba(255,255,255,0.12) 100%)',
                      border: isLightTheme
                        ? '1.2px solid rgba(186,230,253,0.9)'
                        : '1.2px solid rgba(125,211,252,0.6)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      boxShadow: isLightTheme
                        ? '0 3px 12px rgba(56,189,248,0.2), inset 0 1px 2px rgba(255,255,255,1)'
                        : '0 0 16px rgba(56,189,248,0.38), inset 0 1px 2px rgba(255,255,255,0.8)',
                    }}
                  >
                    <div
                      className="absolute inset-0 rounded-full pointer-events-none opacity-90"
                      style={{ background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.4) 45%, transparent 75%)', transform: 'translateX(-25%)' }}
                    />
                  </motion.div>
                )}
                <span className="relative z-10">{item.name}</span>
              </a>
            );
          })}
        </motion.nav>

        {/* ── Spacer to push right capsules to the right ── */}
        <div className="hidden lg:flex flex-1" />

        {/* ── Right action capsules (separated from pill) ── */}
        <div className="hidden lg:flex items-center gap-2">

          {/* Theme + ⌘K capsule */}
          <motion.div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={capsuleStyle}
            whileHover={{ scale: 1.04 }}
          >
            {/* Theme toggle */}
            <button
              onClick={() => { playNavSound(); onToggleTheme(); }}
              className="flex items-center justify-center transition-colors"
              title={isLightTheme ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              aria-label={isLightTheme ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {isLightTheme
                ? <Sun  className="w-3.5 h-3.5 text-[#0f172a]" />
                : <Moon className="w-3.5 h-3.5 text-cyan-300" />
              }
            </button>

            {/* Divider */}
            <div
              className="w-px h-3.5"
              style={{ background: isLightTheme ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.18)' }}
            />

            {/* ⌘K */}
            <button
              onClick={() => { playNavSound(); onOpenCommandPalette(); }}
              className="flex items-center gap-1 transition-colors"
              title="Command Palette (⌘K)"
            >
              <Search className={`w-3 h-3 ${isLightTheme ? 'text-[#475569]' : 'text-white/60'}`} />
              <span className={`text-[11px] font-mono font-medium ${isLightTheme ? 'text-[#1e293b]' : 'text-white/75'}`}>
                ⌘K
              </span>
            </button>
          </motion.div>

          {/* Resume capsule */}
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-300"
            style={capsuleStyle}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => playNavSound()}
            title="Download Resume"
          >
            {/* Corner specular glint */}
            <div
              className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, #ffffff 0%, rgba(255,255,255,0.7) 50%, transparent 100%)', boxShadow: '0 0 5px #ffffff' }}
            />
            <FileDown className={`w-3.5 h-3.5 ${isLightTheme ? 'text-[#1e293b]' : 'text-white/82'}`} />
            <span className={`text-[12px] font-medium ${isLightTheme ? 'text-[#1e293b]' : 'text-white/85'}`}>
              Resume
            </span>
          </motion.a>
        </div>

        {/* ── Mobile hamburger (always right) ── */}
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={isVisible ? { y: 0, opacity: 1 } : { y: -40, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="lg:hidden pointer-events-auto ml-auto"
        >
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full transition-colors"
            style={{
              color: isLightTheme ? '#334155' : '#f1f5f9',
              background: isLightTheme ? 'rgba(255,255,255,0.75)' : 'rgba(15,23,42,0.7)',
              border: isLightTheme ? '1px solid rgba(255,255,255,0.92)' : '1px solid rgba(255,255,255,0.18)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </motion.div>
      </motion.div>

      {/* ── Mobile dropdown ── */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="absolute left-4 right-4 top-[calc(100%+8px)] z-20 rounded-3xl border p-2 shadow-2xl backdrop-blur-3xl lg:hidden"
          style={{
            background: isLightTheme
              ? 'linear-gradient(155deg, rgba(255,255,255,0.96), rgba(239,244,251,0.94))'
              : 'linear-gradient(155deg, rgba(18,26,46,0.96), rgba(4,7,16,0.96))',
            borderColor: isLightTheme ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.18)',
            boxShadow: isLightTheme
              ? '0 18px 42px rgba(63,85,126,0.2), inset 0 1px 1px rgba(255,255,255,0.96)'
              : '0 20px 50px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.14)',
          }}
        >
          <div className="grid grid-cols-2 gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium transition-colors"
                  style={{
                    color: isLightTheme ? '#334155' : '#e2e8f0',
                    background: isActive
                      ? isLightTheme ? 'rgba(186,230,253,0.62)' : 'rgba(56,189,248,0.18)'
                      : 'transparent',
                    boxShadow: isActive
                      ? isLightTheme ? 'inset 0 1px 1px rgba(255,255,255,0.9)' : 'inset 0 1px 1px rgba(255,255,255,0.16)'
                      : undefined,
                  }}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
          <a
            href="#contact"
            onClick={() => { setIsMobileMenuOpen(false); playNavSound(); }}
            className="mt-1 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium"
            style={{ color: isLightTheme ? '#334155' : '#e2e8f0' }}
          >
            <FileDown className="h-4 w-4" />
            Resume &amp; contact
          </a>
        </div>
      )}
    </header>
  );
}
