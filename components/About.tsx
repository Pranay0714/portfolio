'use client';

import React from 'react';
import { motion } from 'framer-motion';

/* ─── Floating refractive micro-droplet ─── */
function MicroDroplet({
  style,
  delay = 0,
  size = 20,
  isLight = false,
}: {
  style?: React.CSSProperties;
  delay?: number;
  size?: number;
  isLight?: boolean;
}) {
  return (
    <motion.div
      animate={{ y: [0, -14, 0], x: [0, 6, 0], rotate: [0, 8, 0] }}
      transition={{ duration: 6 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
      className="absolute pointer-events-none"
      style={style}
    >
      <div
        style={{
          width: size,
          height: size * 1.25,
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          background: isLight
            ? 'radial-gradient(ellipse at 30% 22%, rgba(255,255,255,0.98), rgba(186,230,253,0.55) 42%, rgba(196,181,253,0.22) 78%)'
            : 'radial-gradient(ellipse at 30% 22%, rgba(255,255,255,0.95), rgba(56,189,248,0.4) 42%, rgba(15,23,42,0.25) 78%)',
          border: '1px solid rgba(255,255,255,0.62)',
          boxShadow: isLight
            ? 'inset 0 1.5px 4px rgba(255,255,255,0.95), 0 4px 14px rgba(99,102,241,0.14)'
            : 'inset 0 1.5px 4px rgba(255,255,255,0.9), 0 4px 14px rgba(56,189,248,0.22)',
        }}
      />
    </motion.div>
  );
}

/* ─── Sparkle / 4-point star ─── */
function Sparkle({
  style,
  isLight = false,
  size = 30,
}: {
  style?: React.CSSProperties;
  isLight?: boolean;
  size?: number;
}) {
  return (
    <motion.div
      animate={{ rotate: [0, 360], scale: [1, 1.15, 1] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      className="absolute pointer-events-none"
      style={{ ...style, fontSize: size }}
    >
      <span
        style={{
          display: 'block',
          color: isLight ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.82)',
          textShadow: isLight
            ? '0 0 12px rgba(99,102,241,0.5)'
            : '0 0 14px rgba(125,211,252,0.8)',
        }}
      >
        ✦
      </span>
    </motion.div>
  );
}

/* ─── Ambient blob ─── */
function AmbientBlob({
  isLight,
  className,
  style,
}: {
  isLight: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      className={`absolute rounded-full pointer-events-none ${className ?? ''}`}
      style={style}
    />
  );
}

/* ─── Liquid Glass Pill ─── */
function GlassPill({
  children,
  isLight,
  glow,
}: {
  children: React.ReactNode;
  isLight: boolean;
  glow?: boolean;
}) {
  return (
    <span
      className="inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium tracking-wide relative overflow-hidden"
      style={{
        background: isLight
          ? 'linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(238,242,255,0.68) 100%)'
          : 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 100%)',
        border: isLight
          ? '1px solid rgba(255,255,255,0.96)'
          : '1px solid rgba(255,255,255,0.22)',
        backdropFilter: 'blur(20px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
        boxShadow: isLight
          ? '0 4px 16px rgba(99,102,241,0.12), inset 0 1.5px 2px rgba(255,255,255,0.98)'
          : glow
          ? '0 0 18px rgba(56,189,248,0.3), 0 6px 20px rgba(0,0,0,0.35), inset 0 1.5px 2px rgba(255,255,255,0.32)'
          : '0 6px 20px rgba(0,0,0,0.4), inset 0 1.5px 2px rgba(255,255,255,0.3)',
        color: isLight ? '#1e293b' : 'rgba(255,255,255,0.92)',
      }}
    >
      {/* Specular top-edge */}
      <span
        className="absolute top-0 left-3 right-3 h-[1px] pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)',
        }}
      />
      {children}
    </span>
  );
}

/* ─── Highlight Badge ─── */
function HighlightBadge({
  children,
  isLight,
}: {
  children: React.ReactNode;
  isLight: boolean;
}) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="inline-flex items-center px-5 py-2 rounded-full text-[13px] font-medium tracking-wide relative overflow-hidden cursor-default"
      style={{
        background: isLight
          ? 'linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(238,242,255,0.74) 100%)'
          : 'linear-gradient(145deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.04) 100%)',
        border: isLight
          ? '1px solid rgba(255,255,255,0.96)'
          : '1px solid rgba(255,255,255,0.2)',
        backdropFilter: 'blur(24px) saturate(1.6)',
        WebkitBackdropFilter: 'blur(24px) saturate(1.6)',
        boxShadow: isLight
          ? '0 8px 24px rgba(99,102,241,0.1), inset 0 1.5px 2px rgba(255,255,255,1)'
          : '0 10px 28px rgba(0,0,0,0.45), inset 0 1.5px 2px rgba(255,255,255,0.3)',
        color: isLight ? '#1e293b' : 'rgba(255,255,255,0.9)',
      }}
    >
      {/* Specular */}
      <span
        className="absolute top-0 left-4 right-4 h-[1px] pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)',
        }}
      />
      {children}
    </motion.div>
  );
}

/* ─── Main Export ─── */
interface AboutProps {
  isLightTheme?: boolean;
}

export default function About({ isLightTheme = false }: AboutProps) {
  const isLight = isLightTheme;

  return (
    <section
      id="about"
      className="about-section-rendered relative overflow-hidden select-none"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: '96px',
        paddingBottom: '72px',
        background: isLight
          ? 'linear-gradient(125deg, #f3f4f6 0%, #f1f3f8 52%, #eaeff6 100%)'
          : '#05070c',
      }}
    >
      {/* ── Ambient background canvas ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {isLight ? (
          /* Light mode: pastel blobs */
          <>
            <AmbientBlob
              isLight
              style={{
                top: '-12%',
                right: '-8%',
                width: 620,
                height: 560,
                background:
                  'radial-gradient(circle at 40% 35%, rgba(186,230,253,0.72), rgba(196,181,253,0.32) 52%, transparent 72%)',
                filter: 'blur(70px)',
              }}
            />
            <AmbientBlob
              isLight
              style={{
                bottom: '-18%',
                left: '-10%',
                width: 680,
                height: 600,
                background:
                  'radial-gradient(circle at 55% 60%, rgba(221,214,254,0.6), rgba(186,230,253,0.22) 55%, transparent 74%)',
                filter: 'blur(80px)',
              }}
            />
            <AmbientBlob
              isLight
              style={{
                top: '30%',
                right: '25%',
                width: 320,
                height: 280,
                background:
                  'radial-gradient(circle, rgba(253,230,138,0.28), transparent 70%)',
                filter: 'blur(55px)',
              }}
            />
          </>
        ) : (
          /* Dark mode: indigo/purple blobs */
          <>
            <AmbientBlob
              isLight={false}
              style={{
                top: '-15%',
                right: '-10%',
                width: 700,
                height: 640,
                background:
                  'radial-gradient(circle at 40% 35%, rgba(79,70,229,0.36), rgba(109,40,217,0.2) 52%, transparent 72%)',
                filter: 'blur(90px)',
              }}
            />
            <AmbientBlob
              isLight={false}
              style={{
                bottom: '-20%',
                left: '-12%',
                width: 750,
                height: 680,
                background:
                  'radial-gradient(circle at 55% 60%, rgba(88,28,135,0.5), rgba(67,56,202,0.2) 55%, transparent 75%)',
                filter: 'blur(100px)',
              }}
            />
            <AmbientBlob
              isLight={false}
              style={{
                top: '35%',
                right: '22%',
                width: 380,
                height: 340,
                background:
                  'radial-gradient(circle, rgba(30,64,175,0.18), transparent 70%)',
                filter: 'blur(60px)',
              }}
            />
          </>
        )}
      </div>

      {/* ── Floating micro-droplets ── */}
      <MicroDroplet isLight={isLight} size={18} delay={0}   style={{ top: '14%',  right: '22%' }} />
      <MicroDroplet isLight={isLight} size={13} delay={1.5} style={{ top: '58%',  left: '7%'  }} />
      <MicroDroplet isLight={isLight} size={26} delay={3}   style={{ bottom: '18%', right: '7%' }} />
      <MicroDroplet isLight={isLight} size={11} delay={2}   style={{ top: '38%',  right: '10%' }} />
      <MicroDroplet isLight={isLight} size={16} delay={4.5} style={{ bottom: '34%', left: '18%' }} />

      {/* ── Sparkle stars ── */}
      <Sparkle isLight={isLight} size={28} style={{ bottom: '20%', right: '10%' }} />
      <Sparkle isLight={isLight} size={18} style={{ top: '25%',   right: '5%'  }} />

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-14">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <h2
            className="font-bold tracking-tight leading-[1.08] mb-3"
            style={{
              fontSize: 'clamp(2.4rem, 5.5vw, 4rem)',
              color: isLight ? '#0f172a' : '#f8fafc',
              fontFamily: "system-ui, -apple-system, 'SF Pro Display', BlinkMacSystemFont, sans-serif",
            }}
          >
            About Me.
          </h2>
          <p
            className="text-base sm:text-lg font-normal tracking-wide"
            style={{
              color: isLight
                ? 'rgba(30,41,59,0.62)'
                : 'rgba(248,250,252,0.52)',
            }}
          >
            The person behind the code, driven by curiosity, design, and performance.
          </p>
        </motion.div>

        {/* ── 2-Column Split ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 lg:gap-16 items-start">

          {/* ── Left Column (40%) ── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-7"
          >
            {/* Bold statement headline */}
            <h3
              className="font-bold leading-snug tracking-tight"
              style={{
                fontSize: 'clamp(1.45rem, 2.8vw, 2rem)',
                color: isLight ? '#0f172a' : '#f1f5f9',
                fontFamily: "system-ui, -apple-system, 'SF Pro Display', BlinkMacSystemFont, sans-serif",
              }}
            >
              I build the digital bridges between complex problems and seamless user experiences.
            </h3>

            {/* 3 Glass Capsule pills in a row */}
            <div className="flex flex-wrap items-center gap-2">
              <GlassPill isLight={isLight}>Full-Stack</GlassPill>
              <span
                className="text-lg leading-none"
                style={{ color: isLight ? 'rgba(30,41,59,0.4)' : 'rgba(255,255,255,0.3)' }}
              >
                •
              </span>
              <GlassPill isLight={isLight}>UI/UX</GlassPill>
              <span
                className="text-lg leading-none"
                style={{ color: isLight ? 'rgba(30,41,59,0.4)' : 'rgba(255,255,255,0.3)' }}
              >
                •
              </span>
              <GlassPill isLight={isLight}>Problem Solver</GlassPill>
            </div>
          </motion.div>

          {/* ── Right Column (60%) ── */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-7"
          >
            {/* Paragraph 1 */}
            <p
              className="text-base sm:text-[17px] leading-relaxed"
              style={{
                color: isLight ? 'rgba(15,23,42,0.82)' : 'rgba(226,232,240,0.85)',
              }}
            >
              My journey into development started with a curiosity for how things work on the
              internet, which quickly evolved into a passion for building robust, scalable
              applications. Over the years, I've honed my skills across the entire stack, from
              crafted frontend interactions to architecting performant, cloud-native backend systems.
            </p>

            {/* Paragraph 2 */}
            <p
              className="text-base sm:text-[17px] leading-relaxed"
              style={{
                color: isLight ? 'rgba(15,23,42,0.82)' : 'rgba(226,232,240,0.85)',
              }}
            >
              I believe that code is only as good as the user experience it enables. That's why I
              focus heavily on writing clean, maintainable code, optimizing performance, and
              ensuring that every interface is as intuitive as it is powerful.
            </p>

            {/* ── 3 Highlight Badges ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-3 pt-1"
            >
              <HighlightBadge isLight={isLight}>3+ Years Exp</HighlightBadge>
              <HighlightBadge isLight={isLight}>20+ Projects Completed</HighlightBadge>
              <HighlightBadge isLight={isLight}>Continuous Learner</HighlightBadge>
            </motion.div>
          </motion.div>
        </div>

        {/* ── CTA Button (Bottom Center) ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mt-16"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="relative inline-flex items-center gap-2.5 px-9 py-3.5 rounded-full text-[15px] font-semibold tracking-wide overflow-hidden cursor-pointer"
            style={{
              background: isLight
                ? 'linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(238,242,255,0.72) 100%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 100%)',
              border: isLight
                ? '1px solid rgba(255,255,255,0.98)'
                : '1px solid rgba(255,255,255,0.24)',
              backdropFilter: 'blur(32px) saturate(1.8)',
              WebkitBackdropFilter: 'blur(32px) saturate(1.8)',
              /* Electric-blue inner glow */
              boxShadow: isLight
                ? '0 0 28px rgba(56,189,248,0.28), 0 8px 28px rgba(99,102,241,0.18), inset 0 1.5px 3px rgba(255,255,255,1), inset 0 -1px 2px rgba(56,189,248,0.25)'
                : '0 0 32px rgba(56,189,248,0.38), 0 10px 36px rgba(0,0,0,0.55), inset 0 1.5px 3px rgba(255,255,255,0.55), inset 0 -1px 2px rgba(56,189,248,0.35)',
              color: isLight ? '#0f172a' : 'rgba(255,255,255,0.95)',
              textDecoration: 'none',
            }}
          >
            {/* Top specular edge highlight */}
            <span
              className="absolute top-0 left-6 right-6 h-[1.5px] pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), rgba(125,211,252,0.8), transparent)',
                boxShadow: '0 0 10px rgba(255,255,255,0.7)',
              }}
            />
            {/* Bottom specular edge highlight */}
            <span
              className="absolute bottom-0 left-10 right-10 h-[1px] pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.55), transparent)',
              }}
            />
            {/* Electric-blue ambient glow layer behind */}
            <span
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: isLight
                  ? 'radial-gradient(ellipse at 50% 120%, rgba(56,189,248,0.16), transparent 60%)'
                  : 'radial-gradient(ellipse at 50% 120%, rgba(56,189,248,0.28), transparent 60%)',
              }}
            />
            <span className="relative z-10">Let's Connect</span>
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
