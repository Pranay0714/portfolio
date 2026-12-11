'use client';

import React, { useState, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';

// ─── Floating Particles ───────────────────────────────────────────────────────

const PARTICLES = [
  { id: 1,  x: 8,   y: 18,  size: 11, dur: 9,   delay: 0,   amp: 14, color: 'rgba(56,189,248,0.25)' },
  { id: 2,  x: 82,  y: 12,  size: 7,  dur: 7,   delay: 0.4, amp: 10, color: 'rgba(125,211,252,0.22)' },
  { id: 3,  x: 14,  y: 60,  size: 8,  dur: 8,   delay: 0.9, amp: 12, color: 'rgba(192,132,252,0.24)' },
  { id: 4,  x: 78,  y: 45,  size: 5,  dur: 7.5, delay: 0.2, amp: 8,  color: 'rgba(56,189,248,0.2)'  },
  { id: 5,  x: 6,   y: 80,  size: 9,  dur: 10,  delay: 0.7, amp: 13, color: 'rgba(167,139,250,0.2)' },
  { id: 6,  x: 88,  y: 68,  size: 6,  dur: 8.5, delay: 0.3, amp: 9,  color: 'rgba(125,211,252,0.26)' },
  { id: 7,  x: 50,  y: 8,   size: 5,  dur: 6,   delay: 1.1, amp: 7,  color: 'rgba(255,255,255,0.22)' },
  { id: 8,  x: 42,  y: 88,  size: 7,  dur: 9,   delay: 0.6, amp: 11, color: 'rgba(192,132,252,0.22)' },
  { id: 9,  x: 22,  y: 35,  size: 4,  dur: 7,   delay: 1.3, amp: 6,  color: 'rgba(255,255,255,0.2)'  },
  { id: 10, x: 72,  y: 78,  size: 10, dur: 8,   delay: 0.5, amp: 12, color: 'rgba(56,189,248,0.18)'  },
  { id: 11, x: 35,  y: 92,  size: 6,  dur: 7,   delay: 1.5, amp: 8,  color: 'rgba(125,211,252,0.2)'  },
  { id: 12, x: 65,  y: 22,  size: 4,  dur: 6.5, delay: 0.8, amp: 7,  color: 'rgba(255,255,255,0.25)' },
];

// ─── SVG Icons ────────────────────────────────────────────────────────────────

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// ─── Ambient Blob ─────────────────────────────────────────────────────────────

function Blob({ cx, cy, w, h, color, dur, delay }: {
  cx: string; cy: string; w: string; h: string;
  color: string; dur: number; delay: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: cx, top: cy, width: w, height: h, x: '-50%', y: '-50%',
        background: `radial-gradient(ellipse, ${color} 0%, transparent 72%)`,
        filter: 'blur(90px)',
      }}
      animate={{ opacity: [0.5, 0.82, 0.5], scale: [0.95, 1.06, 0.95] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}

// ─── Glass Input Field ────────────────────────────────────────────────────────

interface GlassInputProps {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  index: number;
  isLight?: boolean;
}

function GlassInput({ label, type = 'text', placeholder, value, onChange, multiline, rows = 4, required, index, isLight = false }: GlassInputProps) {
  const [focused, setFocused] = useState(false);

  const baseStyle: React.CSSProperties = {
    background: focused
      ? isLight
        ? 'linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(238,242,255,0.82) 100%)'
        : 'linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)'
      : isLight
        ? 'linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(238,242,255,0.64) 100%)'
        : 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: focused
      ? '1px solid rgba(56,189,248,0.55)'
      : isLight ? '1px solid rgba(255,255,255,0.92)' : '1px solid rgba(255,255,255,0.12)',
    borderRadius: 14,
    color: isLight ? (focused ? '#0f172a' : '#1e293b') : 'rgba(255,255,255,0.92)',
    outline: 'none',
    width: '100%',
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
    fontSize: 14,
    transition: 'border-color 0.3s, background 0.3s, box-shadow 0.3s',
    boxShadow: focused
      ? isLight
        ? '0 0 0 3px rgba(56,189,248,0.14), 0 4px 20px rgba(99,102,241,0.1), inset 0 1px 1px rgba(255,255,255,1)'
        : '0 0 0 3px rgba(56,189,248,0.18), 0 4px 20px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.15)'
      : isLight
        ? '0 4px 16px rgba(99,102,241,0.08), inset 0 1px 1px rgba(255,255,255,0.98)'
        : '0 4px 16px rgba(0,0,0,0.25), inset 0 1px 1px rgba(255,255,255,0.08)',
    padding: multiline ? '14px 18px' : '13px 18px',
    resize: 'none' as const,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.08 + 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Label */}
      <label
        className="block mb-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-300"
        style={{ color: focused ? 'rgba(56,189,248,0.9)' : isLight ? 'rgba(30,41,59,0.5)' : 'rgba(255,255,255,0.45)' }}
      >
        {label}
      </label>

      {/* Focus glow */}
      <AnimatePresence>
        {focused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 50% 0%, rgba(56,189,248,0.12) 0%, transparent 70%)',
              borderRadius: 14,
              filter: 'blur(2px)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Top specular on focus */}
      {focused && (
        <div
          className="absolute top-[38px] left-4 right-4 h-[1px] pointer-events-none z-10"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.6), transparent)' }}
        />
      )}

      {multiline ? (
        <textarea
          required={required}
          rows={rows}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={baseStyle}
          className="placeholder:text-white/25"
        />
      ) : (
        <input
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={baseStyle}
          className="placeholder:text-white/25"
        />
      )}
    </motion.div>
  );
}

// ─── Send Button ──────────────────────────────────────────────────────────────

function SendButton({ loading, submitted }: { loading: boolean; submitted: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  return (
    <motion.button
      type="submit"
      disabled={loading || submitted}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
      animate={{ scale: pressed ? 0.97 : 1 }}
      className="relative w-full overflow-hidden select-none"
      style={{
        borderRadius: 50,
        padding: '14px 28px',
        background: hovered
          ? 'linear-gradient(135deg, rgba(56,189,248,0.55) 0%, rgba(14,165,233,0.42) 40%, rgba(56,189,248,0.48) 100%)'
          : 'linear-gradient(135deg, rgba(56,189,248,0.40) 0%, rgba(14,165,233,0.28) 40%, rgba(56,189,248,0.35) 100%)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: hovered
          ? '1px solid rgba(125,211,252,0.85)'
          : '1px solid rgba(56,189,248,0.55)',
        boxShadow: hovered
          ? '0 0 32px rgba(56,189,248,0.55), 0 12px 32px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.65)'
          : '0 0 18px rgba(56,189,248,0.35), 0 8px 24px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.45)',
        cursor: loading ? 'wait' : 'pointer',
        transition: 'all 0.3s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      {/* Inner sheen sweep */}
      <motion.div
        className="absolute inset-y-0 pointer-events-none"
        style={{ width: '45%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)', filter: 'blur(3px)' }}
        animate={hovered ? { x: ['-100%', '300%'] } : { x: '-100%' }}
        transition={{ duration: hovered ? 0.7 : 0.1, ease: 'easeOut' }}
      />
      {/* Top specular */}
      <div
        className="absolute top-0 left-8 right-8 h-[1.5px] rounded-full pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)', opacity: hovered ? 1 : 0.7 }}
      />

      <span
        className="relative z-10 flex items-center justify-center gap-2.5 font-semibold tracking-wide"
        style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
          fontSize: 15,
          color: 'rgba(255,255,255,0.95)',
          textShadow: hovered ? '0 0 12px rgba(56,189,248,0.9)' : '0 0 6px rgba(56,189,248,0.5)',
        }}
      >
        {loading ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
            />
            Sending…
          </>
        ) : submitted ? (
          <>
            <CheckIcon />
            Message Sent!
          </>
        ) : (
          'Send Message'
        )}
      </span>
    </motion.button>
  );
}

// ─── Social Capsule ───────────────────────────────────────────────────────────

function SocialCapsule({
  href, icon, label, index, isLight = false,
}: {
  href: string; icon: React.ReactNode; label: string; index: number; isLight?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.4 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ y: [0, -4, 0, 4, 0] }}
      className="flex items-center gap-3 px-4 py-3 select-none cursor-pointer relative overflow-hidden"
      style={{
        background: hovered
          ? isLight
            ? 'linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(238,242,255,0.78) 100%)'
            : 'linear-gradient(145deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.06) 100%)'
          : isLight
            ? 'linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(238,242,255,0.62) 100%)'
            : 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        border: hovered
          ? isLight ? '1px solid rgba(255,255,255,0.98)' : '1px solid rgba(255,255,255,0.35)'
          : isLight ? '1px solid rgba(255,255,255,0.92)' : '1px solid rgba(255,255,255,0.14)',
        borderRadius: 50,
        boxShadow: hovered
          ? isLight
            ? '0 16px 40px rgba(99,102,241,0.14), inset 0 1px 1px rgba(255,255,255,1), 0 0 18px rgba(99,102,241,0.1)'
            : '0 16px 40px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.55), 0 0 20px rgba(56,189,248,0.18)'
          : isLight
            ? '0 10px 28px rgba(99,102,241,0.1), inset 0 1px 1px rgba(255,255,255,0.98)'
            : '0 10px 28px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.28)',
        transition: 'all 0.3s cubic-bezier(0.22,1,0.36,1)',
        textDecoration: 'none',
        display: 'flex',
        minWidth: 160,
      } as React.CSSProperties}
    >
      {/* Top specular */}
      <div
        className="absolute top-0 left-6 right-6 h-[1px] pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)', opacity: hovered ? 1 : 0.55 }}
      />
      {/* Glare on hover */}
      {hovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 pointer-events-none rounded-full"
          style={{ background: 'radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.12) 0%, transparent 65%)' }}
        />
      )}

      {/* Icon wrapper */}
      <div
        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
        style={{
          background: 'linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.06) 100%)',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.4)',
          color: 'rgba(255,255,255,0.88)',
        }}
      >
        {icon}
      </div>

      <span
        className="relative z-10 font-medium"
        style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
          fontSize: 13,
          color: isLight
            ? (hovered ? '#0f172a' : '#475569')
            : (hovered ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.70)'),
          transition: 'color 0.3s',
          letterSpacing: '0.01em',
        }}
      >
        {label}
      </span>
    </motion.a>
  );
}

// ─── Main Glass Panel ─────────────────────────────────────────────────────────

function ContactPanel({ isLight = false }: { isLight?: boolean }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [hovered, setHovered] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const sTiltX = useSpring(tiltX, { stiffness: 100, damping: 28, mass: 0.6 });
  const sTiltY = useSpring(tiltY, { stiffness: 100, damping: 28, mass: 0.6 });
  const glareX = useTransform(sTiltY, [-5, 5], ['26%', '70%']);
  const glareY = useTransform(sTiltX, [-5, 5], ['18%', '60%']);

  const handleMove = useCallback((e: React.MouseEvent) => {
    if (!panelRef.current) return;
    const r = panelRef.current.getBoundingClientRect();
    tiltX.set(((e.clientY - r.top) / r.height - 0.5) * -3.5);
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 3.5);
  }, [tiltX, tiltY]);

  const handleLeave = useCallback(() => {
    setHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  }, [tiltX, tiltY]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    }, 1400);
  };

  return (
    <motion.div
      ref={panelRef}
      style={{
        rotateX: sTiltX,
        rotateY: sTiltY,
        transformStyle: 'preserve-3d',
        perspective: '1200px',
      }}
      initial={{ opacity: 0, y: 50, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      animate={{ y: [0, -6, 0, 6, 0] }}
      // @ts-ignore
      transition2={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      className="relative will-change-transform cursor-default w-full max-w-[520px]"
    >
      {/* Outer ambient glow */}
      <motion.div
        animate={{ opacity: hovered ? 0.8 : 0.45 }}
        transition={{ duration: 0.4 }}
        className="absolute -inset-6 rounded-[44px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(56,189,248,0.14) 0%, rgba(109,40,217,0.1) 50%, transparent 72%)',
          filter: 'blur(24px)',
        }}
      />

      {/* Main glass card */}
      <motion.div
        animate={{
          boxShadow: hovered
            ? isLight
              ? '0 40px 80px rgba(99,102,241,0.18), inset 0 1px 1px rgba(255,255,255,1), 0 0 50px rgba(99,102,241,0.1)'
              : '0 40px 80px rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.45), 0 0 50px rgba(56,189,248,0.12)'
            : isLight
              ? '0 30px 60px rgba(99,102,241,0.12), inset 0 1px 1px rgba(255,255,255,1)'
              : '0 30px 60px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.28)',
          borderColor: hovered
            ? isLight ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.28)'
            : isLight ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.14)',
        }}
        transition={{ duration: 0.4 }}
        className="relative rounded-[32px] overflow-hidden"
        style={{
          background: isLight
            ? 'linear-gradient(145deg, rgba(255,255,255,0.84) 0%, rgba(248,250,255,0.7) 50%, rgba(238,242,255,0.65) 100%)'
            : 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.025) 100%)',
          backdropFilter: 'blur(35px) saturate(1.5)',
          WebkitBackdropFilter: 'blur(35px) saturate(1.5)',
          border: isLight ? '1px solid rgba(255,255,255,0.92)' : '1px solid rgba(255,255,255,0.14)',
        }}
      >
        {/* Top edge specular */}
        <div
          className="absolute top-0 left-10 right-10 h-[1.5px] pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.82), rgba(125,211,252,0.7), rgba(255,255,255,0.82), transparent)',
            boxShadow: '0 0 16px rgba(125,211,252,0.5)',
            opacity: hovered ? 1 : 0.75,
            transition: 'opacity 0.4s',
          }}
        />


        {/* Gradient inner border mask */}
        <div
          className="absolute inset-0 rounded-[32px] pointer-events-none opacity-45"
          style={{
            padding: '1px',
            background: 'linear-gradient(145deg, rgba(255,255,255,0.5) 0%, rgba(56,189,248,0.4) 28%, rgba(255,255,255,0) 55%, rgba(167,139,250,0.25) 80%, rgba(255,255,255,0.4) 100%)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* ── Content ── */}
        <div className="relative z-10 p-8 sm:p-10" style={{ transform: 'translateZ(20px)' }}>

          <AnimatePresence mode="wait">
            {submitted ? (
              /* Success state */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: -20 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="py-10 flex flex-col items-center text-center gap-5"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(145deg, rgba(56,189,248,0.3) 0%, rgba(14,165,233,0.15) 100%)',
                    border: '1.5px solid rgba(56,189,248,0.65)',
                    boxShadow: '0 0 28px rgba(56,189,248,0.5), inset 0 1px 1px rgba(255,255,255,0.5)',
                    color: 'rgba(125,211,252,0.95)',
                  }}
                >
                  <CheckIcon />
                </div>
                <h3
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}
                >
                  Message Sent!
                </h3>
                <p className="text-sm text-white/50 max-w-xs leading-relaxed">
                  Thanks for reaching out. I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-5 py-2 rounded-full text-xs font-medium text-white/65 hover:text-white/90 transition-colors"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.14)',
                  }}
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              /* Form state */
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: -16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center mb-8"
                >
                  <h2
                    className="text-3xl sm:text-4xl font-bold leading-tight"
                    style={{
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
                      letterSpacing: '-0.02em',
                      color: isLight ? '#0f172a' : '#ffffff',
                      textShadow: isLight ? 'none' : '0 0 40px rgba(56,189,248,0.2)',
                    }}
                  >
                    Let's Build<br />
                    <span style={{ color: isLight ? '#475569' : 'rgba(255,255,255,0.92)' }}>Something Great.</span>
                  </h2>
                </motion.div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <GlassInput
                    label="Name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    required
                    index={0}
                    isLight={isLight}
                  />
                  <GlassInput
                    label="Email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    required
                    index={1}
                    isLight={isLight}
                  />
                  <GlassInput
                    label="Message"
                    placeholder="Tell me about your project…"
                    value={form.message}
                    onChange={(v) => setForm({ ...form, message: v })}
                    multiline
                    rows={4}
                    required
                    index={2}
                    isLight={isLight}
                  />

                  <div className="pt-2">
                    <SendButton loading={loading} submitted={submitted} />
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom edge reflection */}
        <div
          className="absolute bottom-0 left-12 right-12 h-[1px] pointer-events-none opacity-20"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.8), rgba(167,139,250,0.6), transparent)' }}
        />
      </motion.div>
    </motion.div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export default function Contact({ isLightTheme = false }: { isLightTheme?: boolean }) {
  const isLight = isLightTheme;
  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-8 overflow-hidden flex items-center justify-center"
      style={{
        background: isLight
          ? 'linear-gradient(125deg, #f3f4f6 0%, #f1f3f8 52%, #eaeff6 100%)'
          : '#050709',
        minHeight: '100vh',
      }}
    >
      {/* ── Ambient background blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Blob cx="18%"  cy="28%"  w="700px" h="600px" color={isLight ? 'rgba(186,230,253,0.58)' : 'rgba(37,99,235,0.24)'}   dur={10} delay={0}   />
        <Blob cx="82%"  cy="35%"  w="640px" h="560px" color={isLight ? 'rgba(196,181,253,0.52)' : 'rgba(109,40,217,0.22)'}  dur={12} delay={1.5} />
        <Blob cx="50%"  cy="70%"  w="760px" h="480px" color={isLight ? 'rgba(186,230,253,0.42)' : 'rgba(56,189,248,0.14)'}  dur={14} delay={3}   />
        <Blob cx="8%"   cy="72%"  w="420px" h="380px" color={isLight ? 'rgba(221,214,254,0.45)' : 'rgba(167,139,250,0.16)'} dur={9}  delay={2}   />
        <Blob cx="92%"  cy="80%"  w="460px" h="400px" color={isLight ? 'rgba(253,230,138,0.3)'  : 'rgba(192,132,252,0.15)'} dur={11} delay={0.8} />
      </div>

      {/* ── Floating particles ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute will-change-transform"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.88, 0.88], y: [0, -p.amp * 0.5, 0, p.amp * 0.45, 0] }}
            transition={{
              opacity: { duration: 1.2, delay: p.delay + 0.4 },
              y: { duration: p.dur, repeat: Infinity, ease: 'easeInOut', delay: p.delay },
            }}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background: isLight
                  ? `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95) 0%, ${p.color} 44%, rgba(255,255,255,0.2) 78%, transparent 100%)`
                  : `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.75) 0%, ${p.color} 44%, rgba(255,255,255,0.05) 78%, transparent 100%)`,
                border: '1px solid rgba(255,255,255,0.28)',
                boxShadow: `0 2px 8px ${p.color}, inset 0 1px 2px rgba(255,255,255,0.5)`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* ── Sparkle stars ── */}
      {[
        { x: '91%', y: '88%', size: 28 },
        { x: '4%',  y: '50%', size: 18 },
        { x: '95%', y: '15%', size: 14 },
        { x: '50%', y: '95%', size: 12 },
      ].map((s, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: s.x, top: s.y }}
          animate={{ opacity: [0.2, 0.7, 0.2], rotate: [0, 45, 0] }}
          transition={{ duration: 4 + i * 1.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.9 }}
        >
          <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill={isLight ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.55)'}>
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </svg>
        </motion.div>
      ))}

      {/* ── Layout: Form + Social Capsules ── */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-10">

        {/* Main Glass Form Panel */}
        <ContactPanel isLight={isLight} />

        {/* Social Capsules */}
        <div className="flex flex-row lg:flex-col gap-4 lg:pt-28">
          <SocialCapsule
            href="https://github.com/pranayparmar"
            icon={<GitHubIcon size={16} />}
            label="@PranayParmar"
            index={0}
            isLight={isLight}
          />
          <SocialCapsule
            href="https://linkedin.com/in/pranayparmar"
            icon={<LinkedInIcon size={16} />}
            label="/in/pranayparmar"
            index={1}
            isLight={isLight}
          />
        </div>
      </div>
    </section>
  );
}
