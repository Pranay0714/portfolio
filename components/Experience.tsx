'use client';

import React, { useState, useCallback, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';

// ─── Data ────────────────────────────────────────────────────────────────────

const EXPERIENCES = [
  {
    id: 'exp-1',
    type: 'work' as const,
    side: 'left' as const,
    role: 'Senior Full Stack Developer',
    company: 'TechCorp Inc.',
    duration: 'Current, 2021 – Present',
    badge: 'CURRENT',
    highlights: [
      'Led development of scalable microservices architecture.',
      'Mentored junior developers and improved code quality standards.',
      'Optimized application performance by 40%.',
    ],
    accent: '#38bdf8',
    accentRgb: '56,189,248',
  },
  {
    id: 'exp-2',
    type: 'work' as const,
    side: 'right' as const,
    role: 'Full Stack Developer',
    company: 'Innovate Solutions',
    duration: '2018 – 2021',
    badge: null,
    highlights: [
      'Built and maintained key product features end-to-end.',
      'Integrated third-party APIs and payment gateways.',
      'Improved CI/CD pipeline efficiency by 35%.',
    ],
    accent: '#818cf8',
    accentRgb: '129,140,248',
  },
  {
    id: 'edu-1',
    type: 'education' as const,
    side: 'left' as const,
    role: 'M.S. in Computer Science',
    company: 'State University',
    duration: '2016 – 2018',
    badge: null,
    highlights: [
      'Specialized in Distributed Systems & ML.',
      'Graduate Research Assistant – NLP Lab.',
    ],
    accent: '#a78bfa',
    accentRgb: '167,139,250',
  },
  {
    id: 'edu-2',
    type: 'education' as const,
    side: 'right' as const,
    role: 'B.E. in Information Technology',
    company: 'Engineering College',
    duration: '2012 – 2016',
    badge: null,
    highlights: [
      'Graduated with First Class Distinction.',
      'Led technical club and organized hackathons.',
    ],
    accent: '#c084fc',
    accentRgb: '192,132,252',
  },
];

// ─── Floating Particles ───────────────────────────────────────────────────────

const PARTICLES = [
  { id: 1,  x: 5,  y: 10, size: 10, dur: 9,   delay: 0,   amp: 14, color: 'rgba(56,189,248,0.22)' },
  { id: 2,  x: 90, y: 8,  size: 7,  dur: 7,   delay: 0.4, amp: 10, color: 'rgba(125,211,252,0.2)' },
  { id: 3,  x: 12, y: 52, size: 5,  dur: 8,   delay: 1,   amp: 8,  color: 'rgba(192,132,252,0.22)' },
  { id: 4,  x: 93, y: 40, size: 12, dur: 11,  delay: 0.2, amp: 16, color: 'rgba(56,189,248,0.18)' },
  { id: 5,  x: 4,  y: 78, size: 8,  dur: 9.5, delay: 0.7, amp: 11, color: 'rgba(255,255,255,0.2)' },
  { id: 6,  x: 96, y: 70, size: 6,  dur: 7.5, delay: 0.3, amp: 9,  color: 'rgba(125,211,252,0.25)' },
  { id: 7,  x: 48, y: 4,  size: 5,  dur: 6,   delay: 0.9, amp: 7,  color: 'rgba(167,139,250,0.28)' },
  { id: 8,  x: 50, y: 93, size: 7,  dur: 8.5, delay: 0.6, amp: 10, color: 'rgba(192,132,252,0.2)' },
  { id: 9,  x: 20, y: 28, size: 4,  dur: 10,  delay: 1.2, amp: 6,  color: 'rgba(255,255,255,0.18)' },
  { id: 10, x: 78, y: 58, size: 9,  dur: 8,   delay: 0.5, amp: 12, color: 'rgba(56,189,248,0.15)' },
  { id: 11, x: 33, y: 86, size: 6,  dur: 7,   delay: 1.4, amp: 8,  color: 'rgba(125,211,252,0.22)' },
  { id: 12, x: 68, y: 20, size: 4,  dur: 6.5, delay: 0.8, amp: 7,  color: 'rgba(255,255,255,0.25)' },
];

// ─── Icons ───────────────────────────────────────────────────────────────────

function BriefcaseIcon({ color }: { color: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  );
}

function GraduationCapIcon({ color }: { color: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

// ─── Glass Card ───────────────────────────────────────────────────────────────

function TimelineCard({ item, index, isLight = false }: { item: typeof EXPERIENCES[0]; index: number; isLight?: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const sTiltX = useSpring(tiltX, { stiffness: 180, damping: 24, mass: 0.5 });
  const sTiltY = useSpring(tiltY, { stiffness: 180, damping: 24, mass: 0.5 });
  const glareX = useTransform(sTiltY, [-6, 6], ['26%', '70%']);
  const glareY = useTransform(sTiltX, [-6, 6], ['18%', '62%']);

  const handleMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    tiltX.set(((e.clientY - r.top) / r.height - 0.5) * -5);
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 5);
  }, [tiltX, tiltY]);

  const handleLeave = useCallback(() => {
    setHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  }, [tiltX, tiltY]);

  const isLeft = item.side === 'left';

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      animate={{ y: [0, -5, 0, 5, 0] }}
      style={{ animationDelay: `${index * 0.6}s` }}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX: sTiltX,
          rotateY: sTiltY,
          transformStyle: 'preserve-3d',
          perspective: '1000px',
          width: '100%',
          maxWidth: 360,
        }}
        animate={{ y: [0, -4, 0, 4, 0] }}
        transition={{ duration: 6 + index * 0.7, repeat: Infinity, ease: 'easeInOut' }}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        className="relative select-none cursor-default will-change-transform"
      >
        {/* Card body */}
        <motion.div
          className="relative rounded-2xl overflow-hidden"
          animate={{
            borderColor: hovered
              ? `rgba(${item.accentRgb},0.6)`
              : 'rgba(255,255,255,0.12)',
            boxShadow: hovered
              ? `0 20px 50px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.45), 0 0 30px rgba(${item.accentRgb},0.35)`
              : `0 14px 36px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.22), 0 0 12px rgba(${item.accentRgb},0.18)`,
          }}
          transition={{ duration: 0.35 }}
          style={{
            background: isLight
              ? `linear-gradient(145deg, rgba(255,255,255,0.82) 0%, rgba(248,250,255,0.68) 50%, rgba(${item.accentRgb},0.06) 100%)`
              : `linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.04) 50%, rgba(${item.accentRgb},0.07) 100%)`,
            backdropFilter: 'blur(40px) saturate(1.5)',
            WebkitBackdropFilter: 'blur(40px) saturate(1.5)',
            border: isLight ? '1px solid rgba(255,255,255,0.92)' : '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {/* Top specular edge */}
          <div className="absolute top-0 left-6 right-6 h-[1px] pointer-events-none"
            style={{
              background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.8), rgba(${item.accentRgb},0.9), rgba(255,255,255,0.8), transparent)`,
              opacity: hovered ? 1 : 0.6,
              transition: 'opacity 0.3s',
            }}
          />



          {/* Inner gradient border */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-40"
            style={{
              padding: '1px',
              background: `linear-gradient(140deg, rgba(255,255,255,0.45) 0%, rgba(${item.accentRgb},0.5) 40%, transparent 60%, rgba(255,255,255,0.12) 100%)`,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />

          {/* Content */}
          <div className="relative z-10 p-5" style={{ transform: 'translateZ(15px)' }}>
            {/* Label row */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                {item.type === 'work'
                  ? <BriefcaseIcon color={item.accent} />
                  : <GraduationCapIcon color={item.accent} />
                }
                <span className="text-[10px] font-mono uppercase tracking-[0.2em]" style={{ color: item.accent }}>
                  {item.type === 'work' ? 'Work Experience' : 'Education'}
                </span>
              </div>
              <AnimatePresence>
                {item.badge && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="px-2 py-0.5 rounded-full text-[9px] font-bold tracking-[0.15em] uppercase"
                    style={{
                      background: `rgba(${item.accentRgb},0.15)`,
                      border: `1px solid rgba(${item.accentRgb},0.55)`,
                      color: item.accent,
                      boxShadow: `0 0 10px rgba(${item.accentRgb},0.4)`,
                    }}
                  >
                    {item.badge}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Role */}
            <h3 className="text-[17px] font-bold leading-tight mb-1 tracking-tight" style={{ color: isLight ? '#0f172a' : 'rgba(255,255,255,0.95)' }}>
              {item.role}
            </h3>

            {/* Company + Duration */}
            <div className="flex items-center gap-2 flex-wrap mb-3">
              <span className="text-xs font-semibold" style={{ color: isLight ? '#475569' : 'rgba(255,255,255,0.65)' }}>{item.company}</span>
              <span style={{ color: isLight ? 'rgba(30,41,59,0.25)' : 'rgba(255,255,255,0.2)' }} className="text-xs">·</span>
              <span
                className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                style={{
                  background: isLight ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.06)',
                  border: isLight ? '1px solid rgba(99,102,241,0.15)' : '1px solid rgba(255,255,255,0.1)',
                  color: isLight ? '#475569' : 'rgba(255,255,255,0.5)',
                }}
              >
                {item.duration}
              </span>
            </div>

            {/* Divider */}
            <div className="mb-3 h-px" style={{ background: `linear-gradient(90deg, rgba(${item.accentRgb},0.45), rgba(255,255,255,0.06), transparent)` }} />

            {/* Highlights */}
            <ul className="space-y-2">
              {item.highlights.map((hl, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 + i * 0.07 + 0.25 }}
                  className="flex items-start gap-2 text-[12px] leading-snug"
                  style={{ color: isLight ? '#475569' : 'rgba(255,255,255,0.55)' }}
                >
                  <span
                    className="mt-[5px] shrink-0 w-1.5 h-1.5 rounded-full"
                    style={{
                      background: item.accent,
                      boxShadow: `0 0 6px rgba(${item.accentRgb},0.7)`,
                    }}
                  />
                  {hl}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Bottom reflection */}
          <div
            className="absolute bottom-0 left-8 right-8 h-[1px] pointer-events-none opacity-25"
            style={{ background: `linear-gradient(90deg, transparent, rgba(${item.accentRgb},1), transparent)` }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// ─── Axis Node ────────────────────────────────────────────────────────────────

function AxisNode({ item, index }: { item: typeof EXPERIENCES[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1 + 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex items-center justify-center"
    >
      {/* Pulse ring */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.55, 0, 0.55] }}
        transition={{ duration: 2.2 + index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute rounded-full"
        style={{
          width: 44,
          height: 44,
          background: `radial-gradient(circle, rgba(${item.accentRgb},0.7) 0%, transparent 70%)`,
          filter: 'blur(4px)',
        }}
      />
      {/* Node capsule */}
      <div
        className="relative w-9 h-9 rounded-full flex items-center justify-center"
        style={{
          background: `linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.05) 60%, rgba(${item.accentRgb},0.12) 100%)`,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1.5px solid rgba(${item.accentRgb},0.65)`,
          boxShadow: `0 0 18px rgba(${item.accentRgb},0.6), inset 0 1px 1px rgba(255,255,255,0.5)`,
        }}
      >
        {/* Inner top specular */}
        <div
          className="absolute top-0.5 left-1 right-1 h-[1px] rounded-full"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)' }}
        />
        {item.type === 'work'
          ? <BriefcaseIcon color={item.accent} />
          : <GraduationCapIcon color={item.accent} />
        }
      </div>
    </motion.div>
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
        filter: 'blur(88px)',
      }}
      animate={{ opacity: [0.55, 0.85, 0.55], scale: [0.96, 1.06, 0.96] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Experience({ isLightTheme = false }: { isLightTheme?: boolean }) {
  const isLight = isLightTheme;
  return (
    <section
      id="experience"
      className="relative py-24 px-4 sm:px-8 overflow-hidden"
      style={{
        background: isLight
          ? 'linear-gradient(125deg, #f3f4f6 0%, #f1f3f8 52%, #eaeff6 100%)'
          : '#050709',
        minHeight: '100vh',
      }}
    >
      {/* ── Ambient background blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Blob cx="16%"  cy="20%"  w="660px" h="560px" color={isLight ? 'rgba(186,230,253,0.55)' : 'rgba(37,99,235,0.22)'}   dur={9}  delay={0} />
        <Blob cx="84%"  cy="30%"  w="600px" h="520px" color={isLight ? 'rgba(196,181,253,0.48)' : 'rgba(109,40,217,0.20)'}  dur={11} delay={1.5} />
        <Blob cx="50%"  cy="62%"  w="720px" h="460px" color={isLight ? 'rgba(186,230,253,0.38)' : 'rgba(56,189,248,0.13)'}  dur={13} delay={3} />
        <Blob cx="8%"   cy="70%"  w="380px" h="360px" color={isLight ? 'rgba(221,214,254,0.42)' : 'rgba(167,139,250,0.16)'} dur={8}  delay={2} />
        <Blob cx="92%"  cy="78%"  w="400px" h="360px" color={isLight ? 'rgba(253,230,138,0.28)' : 'rgba(192,132,252,0.14)'} dur={10} delay={0.8} />
      </div>

      {/* ── Floating refractive particles ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute will-change-transform"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.85, 0.85], y: [0, -p.amp * 0.5, 0, p.amp * 0.45, 0] }}
            transition={{
              opacity: { duration: 1.2, delay: p.delay + 0.4 },
              y: { duration: p.dur, repeat: Infinity, ease: 'easeInOut', delay: p.delay },
            }}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background: isLight
                  ? `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, ${p.color} 42%, rgba(255,255,255,0.15) 78%, transparent 100%)`
                  : `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.72) 0%, ${p.color} 42%, rgba(255,255,255,0.05) 78%, transparent 100%)`,
                border: '1px solid rgba(255,255,255,0.28)',
                boxShadow: `0 2px 8px ${p.color}, inset 0 1px 2px rgba(255,255,255,0.5)`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* ── Sparkle stars ── */}
      {[
        { x: '91%', y: '87%', size: 26 },
        { x: '5%',  y: '48%', size: 18 },
        { x: '95%', y: '16%', size: 14 },
      ].map((s, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: s.x, top: s.y }}
          animate={{ opacity: [0.25, 0.7, 0.25], rotate: [0, 45, 0] }}
          transition={{ duration: 4 + i * 1.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.9 }}
        >
          <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill={isLight ? 'rgba(99,102,241,0.45)' : 'rgba(255,255,255,0.55)'}>
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </svg>
        </motion.div>
      ))}

      {/* ── Header ── */}
      <div className="relative z-10 text-center mb-16 sm:mb-20">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold"
          style={{
            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
            letterSpacing: '-0.02em',
            color: isLight ? '#0f172a' : '#ffffff',
            textShadow: isLight
              ? '0 0 60px rgba(99,102,241,0.15)'
              : '0 0 80px rgba(56,189,248,0.22), 0 0 40px rgba(109,40,217,0.18)',
          }}
        >
          Experience.
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-4 h-[1.5px] w-28"
          style={{
            background: isLight
              ? 'linear-gradient(90deg, transparent, rgba(99,102,241,0.7), rgba(167,139,250,0.7), transparent)'
              : 'linear-gradient(90deg, transparent, rgba(56,189,248,0.8), rgba(167,139,250,0.8), transparent)',
            boxShadow: isLight ? '0 0 14px rgba(99,102,241,0.35)' : '0 0 16px rgba(56,189,248,0.5)',
          }}
        />
      </div>

      {/* ── Timeline ── */}
      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Central axis — desktop */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2" style={{ width: 3, zIndex: 2 }}>
          {/* Glow track */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: isLight
                ? 'linear-gradient(180deg, rgba(99,102,241,0.6) 0%, rgba(109,40,217,0.45) 40%, rgba(167,139,250,0.45) 70%, rgba(192,132,252,0.3) 100%)'
                : 'linear-gradient(180deg, rgba(56,189,248,0.7) 0%, rgba(109,40,217,0.55) 40%, rgba(167,139,250,0.55) 70%, rgba(192,132,252,0.35) 100%)',
              boxShadow: isLight
                ? '0 0 14px rgba(99,102,241,0.45), 0 0 28px rgba(109,40,217,0.25)'
                : '0 0 18px rgba(56,189,248,0.55), 0 0 38px rgba(109,40,217,0.3)',
            }}
          />
          {/* Light sweep */}
          <motion.div
            className="absolute left-0 right-0 rounded-full"
            style={{
              height: '28%',
              background: isLight
                ? 'linear-gradient(180deg, transparent, rgba(255,255,255,0.95), rgba(99,102,241,0.7), transparent)'
                : 'linear-gradient(180deg, transparent, rgba(255,255,255,0.92), rgba(56,189,248,0.85), transparent)',
              filter: 'blur(1px)',
            }}
            animate={{ top: ['-28%', '100%'] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
          />
        </div>

        {/* Entries */}
        <div className="space-y-10 lg:space-y-0">
          {EXPERIENCES.map((item, index) => (
            <div
              key={item.id}
              className="relative lg:flex lg:items-center lg:mb-14"
            >
              {/* ─ LEFT column: card or empty ─ */}
              <div className="flex-1 lg:flex lg:justify-end lg:pr-10">
                {item.side === 'left' ? (
                  <TimelineCard item={item} index={index} isLight={isLight} />
                ) : (
                  <div className="hidden lg:block" style={{ width: 360, height: 1 }} />
                )}
              </div>

              {/* ─ CENTER: node ─ */}
              <div className="hidden lg:flex items-center justify-center flex-shrink-0" style={{ width: 44, zIndex: 20 }}>
                <AxisNode item={item} index={index} />
              </div>

              {/* Mobile node */}
              <div className="lg:hidden flex justify-center my-3">
                <AxisNode item={item} index={index} />
              </div>

              {/* ─ RIGHT column: card or empty ─ */}
              <div className="flex-1 lg:flex lg:justify-start lg:pl-10">
                {item.side === 'right' ? (
                  <TimelineCard item={item} index={index} isLight={isLight} />
                ) : (
                  <div className="hidden lg:block" style={{ width: 360, height: 1 }} />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile left-rail axis */}
        <div className="lg:hidden absolute left-6 top-0 bottom-0 w-[2px]" style={{ zIndex: 1 }}>
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: isLight
                ? 'linear-gradient(180deg, rgba(99,102,241,0.6) 0%, rgba(109,40,217,0.45) 50%, rgba(192,132,252,0.28) 100%)'
                : 'linear-gradient(180deg, rgba(56,189,248,0.65) 0%, rgba(109,40,217,0.5) 50%, rgba(192,132,252,0.3) 100%)',
              boxShadow: isLight ? '0 0 10px rgba(99,102,241,0.4)' : '0 0 12px rgba(56,189,248,0.5)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
