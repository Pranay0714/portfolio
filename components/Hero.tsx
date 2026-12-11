'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from 'framer-motion';
import { ArrowUpRight, FileDown } from 'lucide-react';

let heroAudioCtx: AudioContext | null = null;
function playHeroClick() {
  try {
    if (typeof window === 'undefined') return;
    if (!heroAudioCtx) {
      heroAudioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = heroAudioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(920, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(460, ctx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.13);
  } catch (_) {}
}

// ─── Realistic Water Droplets ────────────────────────────────────────────────

interface WaterDropletProps {
  x: string;
  y: string;
  w: number;
  h: number;
  rotate?: number;
  isTeardrop?: boolean;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  amp?: number;
  dur?: number;
  delay?: number;
  isLightTheme?: boolean;
}

function RealisticDroplet({
  x,
  y,
  w,
  h,
  rotate = 0,
  isTeardrop = false,
  mouseX,
  mouseY,
  amp = 8,
  dur = 8,
  delay = 0,
  isLightTheme = false,
}: WaterDropletProps) {
  const driftX = useSpring(useTransform(mouseX, [-1, 1], [amp * 0.35, -amp * 0.35]), {
    stiffness: 40,
    damping: 28,
  });
  const driftY = useSpring(useTransform(mouseY, [-1, 1], [amp * 0.3, -amp * 0.3]), {
    stiffness: 40,
    damping: 28,
  });

  return (
    <motion.div
      style={{
        left: x,
        top: y,
        width: w,
        height: h,
        x: driftX,
        y: driftY,
        transform: `rotate(${rotate}deg)`,
        zIndex: 30,
      }}
      className="absolute pointer-events-none will-change-transform"
    >
      <motion.div
        animate={{ y: [0, -amp * 0.45, 0, amp * 0.4, 0] }}
        transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
        className="w-full h-full relative"
        style={{
          borderRadius: isTeardrop ? '50% 50% 40% 60% / 60% 40% 60% 40%' : '50%',
          background: isLightTheme
            ? 'radial-gradient(circle at 35% 25%, rgba(255,255,255,0.92) 0%, rgba(186,230,253,0.42) 38%, rgba(167,139,250,0.16) 72%, rgba(255,255,255,0.35) 100%)'
            : 'radial-gradient(circle at 35% 25%, rgba(255,255,255,0.78) 0%, rgba(125,211,252,0.35) 35%, rgba(15,23,42,0.18) 70%, rgba(255,255,255,0.15) 100%)',
          border: isLightTheme ? '1px solid rgba(255,255,255,0.78)' : '1px solid rgba(255,255,255,0.42)',
          boxShadow: isLightTheme
            ? '0 4px 14px rgba(56,100,160,0.18), inset 0 2px 4px rgba(255,255,255,0.95), inset 0 -2px 4px rgba(56,189,248,0.22), 0 0 12px rgba(125,211,252,0.22)'
            : '0 4px 14px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.85), inset 0 -2px 4px rgba(56,189,248,0.25), 0 0 10px rgba(56,189,248,0.25)',
          backdropFilter: 'blur(3px)',
        }}
      >
        {/* Specular highlight dot on top-left */}
        <div
          className="absolute top-1 left-1.5 rounded-full pointer-events-none"
          style={{
            width: Math.max(3, w * 0.22),
            height: Math.max(2, h * 0.18),
            background: 'rgba(255,255,255,0.95)',
            boxShadow: '0 0 4px rgba(255,255,255,0.8)',
          }}
        />
        {/* Caustic light curve on bottom-right */}
        <div
          className="absolute bottom-1 right-1.5 rounded-full pointer-events-none opacity-60"
          style={{
            width: Math.max(3, w * 0.3),
            height: Math.max(1.5, h * 0.12),
            background: 'rgba(255,255,255,0.6)',
            filter: 'blur(0.5px)',
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// ─── Wireframe Tech Icons ───────────────────────────────────────────────────

function TechBrandIcon({ id, isLightTheme }: { id: string; isLightTheme: boolean }) {
  switch (id) {
    case 'react':
      return (
        <svg className="w-5 h-5 text-[#38bdf8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="12" rx="10" ry="4.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="2" fill="#38bdf8" />
        </svg>
      );
    case 'next':
      return (
        <svg
          className={`w-5 h-5 ${isLightTheme ? 'text-slate-800' : 'text-white'}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 3 2 21 22 21 12 3" />
          <line x1="12" y1="11" x2="18.5" y2="21" />
        </svg>
      );
    case 'node':
      return (
        <svg className="w-5 h-5 text-[#5fa04e]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
          <text x="12" y="15" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor" stroke="none">
            JS
          </text>
        </svg>
      );
    case 'mongo':
      return (
        <svg className="w-5 h-5 text-[#47a248]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C11.6 4.3 8.3 7 8.3 11.2c0 4 2.8 6.5 3.7 7.8.2.3.6.3.8 0 .9-1.3 3.7-3.8 3.7-7.8C16.5 7 12.4 4.3 12 0z" />
        </svg>
      );
    default:
      return null;
  }
}

// ─── Optical Glass Bubble Lens for Tech Badges ───────────────────────────────

function TechBubble({
  iconId,
  name,
  tint,
  isLightTheme,
}: {
  iconId: string;
  name: string;
  tint: string;
  isLightTheme: boolean;
}) {
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.14, y: -2 }}
      whileTap={{ scale: 0.94 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={playHeroClick}
      title={name}
      className="relative w-12 h-12 rounded-full flex items-center justify-center cursor-pointer select-none transition-all duration-300"
      style={{
        background: isLightTheme
          ? hover
            ? `radial-gradient(circle at 35% 25%, rgba(255,255,255,0.94) 0%, ${tint}30 58%, rgba(226,232,240,0.55) 100%)`
            : `radial-gradient(circle at 35% 25%, rgba(255,255,255,0.9) 0%, ${tint}20 58%, rgba(226,232,240,0.52) 100%)`
          : hover
            ? `radial-gradient(circle at 35% 25%, rgba(255,255,255,0.3) 0%, ${tint}35 55%, rgba(15,23,42,0.65) 100%)`
            : 'radial-gradient(circle at 35% 25%, rgba(255,255,255,0.18) 0%, rgba(15,23,42,0.45) 65%, rgba(5,7,15,0.75) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: hover
          ? `1.5px solid ${tint}${isLightTheme ? '88' : 'aa'}`
          : isLightTheme
            ? '1.2px solid rgba(255,255,255,0.92)'
            : '1.2px solid rgba(255,255,255,0.22)',
        boxShadow: isLightTheme
          ? hover
            ? `0 10px 24px rgba(56,80,120,0.16), 0 0 18px ${tint}32, inset 0 1px 2px rgba(255,255,255,0.98)`
            : '0 6px 18px rgba(56,80,120,0.12), inset 0 1px 2px rgba(255,255,255,0.98)'
          : hover
            ? `0 10px 24px rgba(0,0,0,0.5), 0 0 20px ${tint}45, inset 0 1px 2px rgba(255,255,255,0.6)`
            : '0 6px 18px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.35)',
      }}
    >
      {/* Top optical lens specular arc */}
      <div
        className="absolute top-1 left-2.5 right-2.5 h-[1.5px] rounded-full pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)',
          opacity: hover ? 1 : 0.75,
        }}
      />
      <div className="relative z-10 flex items-center justify-center">
        <TechBrandIcon id={iconId} isLightTheme={isLightTheme} />
      </div>
    </motion.div>
  );
}

// ─── "Identity & Skills" Liquid Glass Card ───────────────────────────────────

function IdentityCard({
  mouseX,
  mouseY,
  isVisible,
  isLightTheme,
}: {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  isVisible: boolean;
  isLightTheme: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  const gTiltX = useSpring(useTransform(mouseY, [-1, 1], [0.8, -1.6]), { stiffness: 60, damping: 26 });
  const gTiltY = useSpring(useTransform(mouseX, [-1, 1], [-2.2, 2.2]), { stiffness: 60, damping: 26 });
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const sTiltX = useSpring(tiltX, { stiffness: 140, damping: 24, mass: 0.5 });
  const sTiltY = useSpring(tiltY, { stiffness: 140, damping: 24, mass: 0.5 });
  const totalTiltX = useTransform([gTiltX, sTiltX], (latest: number[]) => (latest[0] || 0) + (latest[1] || 0));
  const totalTiltY = useTransform([gTiltY, sTiltY], (latest: number[]) => (latest[0] || 0) + (latest[1] || 0));

  const handleCardMove = (e: React.MouseEvent) => {
    if (!wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltX.set(py * -3.5);
    tiltY.set(px * 3.5);
  };

  const handleCardLeave = () => {
    setHover(false);
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div ref={wrapRef} className="relative flex items-center justify-center w-full max-w-[280px]">
      <motion.div
        animate={{ y: isVisible ? [0, -3, 0, 3, 0] : 0 }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ rotateX: totalTiltX, rotateY: totalTiltY, transformStyle: 'preserve-3d', perspective: '1100px' }}
        onMouseMove={handleCardMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={handleCardLeave}
        className="w-full transform-gpu select-none"
      >
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.92 }}
          animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.92 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
          className="relative w-full rounded-[34px] px-4 py-6 sm:py-7 flex flex-col items-center text-center overflow-hidden transition-all duration-400"
          style={{
            background: isLightTheme
              ? 'linear-gradient(150deg, rgba(255,255,255,0.82) 0%, rgba(242,247,255,0.68) 48%, rgba(255,250,244,0.62) 100%)'
              : 'linear-gradient(150deg, rgba(255,255,255,0.12) 0%, rgba(15,23,42,0.6) 45%, rgba(5,7,15,0.7) 100%)',
            backdropFilter: 'blur(42px) saturate(1.55)',
            WebkitBackdropFilter: 'blur(42px) saturate(1.55)',
            border: isLightTheme
              ? hover ? '1.5px solid rgba(125,211,252,0.7)' : '1.2px solid rgba(255,255,255,0.92)'
              : hover ? '1.5px solid rgba(186,230,253,0.55)' : '1.2px solid rgba(255,255,255,0.2)',
            boxShadow: isLightTheme
              ? hover
                ? '0 32px 75px -15px rgba(63,85,126,0.24), inset 0 1px 2px rgba(255,255,255,1), 0 0 35px rgba(56,189,248,0.15)'
                : '0 24px 60px -15px rgba(63,85,126,0.2), inset 0 1px 2px rgba(255,255,255,1), 0 0 20px rgba(56,189,248,0.08)'
              : hover
                ? '0 32px 75px -15px rgba(0,0,0,0.85), inset 0 1px 2px rgba(255,255,255,0.65), 0 0 35px rgba(56,189,248,0.2)'
                : '0 24px 60px -15px rgba(0,0,0,0.78), inset 0 1px 2px rgba(255,255,255,0.45), 0 0 20px rgba(56,189,248,0.1)',
          }}
        >
          {/* Specular flare glint on top edge (at ~55% of the card width) */}
          <div
            className="absolute -top-[1px] left-[54%] -translate-x-1/2 w-20 h-[2.5px] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, #ffffff 0%, rgba(255,255,255,0.95) 40%, transparent 100%)',
              boxShadow: isLightTheme
                ? '0 0 14px rgba(255,255,255,0.95), 0 0 24px rgba(56,189,248,0.45)'
                : '0 0 14px #ffffff, 0 0 24px rgba(56,189,248,0.75)',
            }}
          />

          {/* Top specular edge highlight line */}
          <div
            className="absolute top-0 left-8 right-8 h-[1.5px] pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), rgba(125,211,252,0.85), transparent)',
              opacity: hover ? 1 : 0.75,
            }}
          />

          {/* Upper Subsection: Avatar with Glowing Refractive Glass Ring */}
          <div className="relative z-10 flex flex-col items-center mt-1 mb-5">
            <div className="relative w-28 h-28 sm:w-30 sm:h-30 rounded-full mb-4 flex items-center justify-center p-1.5">
              {/* Glowing refractive outer ring (lens torus) */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background:
                    'conic-gradient(from 180deg at 50% 50%, rgba(56,189,248,0.9), rgba(125,211,252,1), rgba(167,139,250,0.85), rgba(56,189,248,0.9))',
                  padding: '3px',
                  boxShadow: '0 0 28px rgba(56,189,248,0.65), inset 0 2px 4px rgba(255,255,255,0.85)',
                }}
              />

              {/* Inner lens & Avatar photo */}
              <div
                className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center border border-white/30"
                style={{
                  boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.4), inset 0 -2px 6px rgba(56,189,248,0.25)',
                }}
              >
                <img
                  src="/images/pranay_dark.png"
                  alt="Pranay Parmar"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    // fallback to pranay.png if needed
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('pranay.png')) {
                      target.src = '/images/pranay.png';
                    }
                  }}
                />
              </div>
            </div>

            {/* Typography */}
            <h3 className={`text-2xl font-bold tracking-tight font-sans ${isLightTheme ? 'text-[#111827]' : 'text-white'}`}>
              Pranay Parmar
            </h3>
            <p className={`text-sm font-normal mt-0.5 tracking-wide ${isLightTheme ? 'text-[#64748b]' : 'text-[#93c5fd]'}`}>
              Developer Avatar
            </p>
          </div>

          {/* Lower Attached Tray: Technology Badges in Glass Bubbles */}
          <div
            className="relative z-10 w-full rounded-[24px] p-2.5 sm:p-3 flex items-center justify-around gap-2 transition-all duration-300"
            style={{
              background: isLightTheme
                ? 'linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(235,242,252,0.64) 100%)'
                : 'linear-gradient(180deg, rgba(15,23,42,0.55) 0%, rgba(5,7,15,0.7) 100%)',
              border: isLightTheme ? '1px solid rgba(255,255,255,0.9)' : '1px solid rgba(255,255,255,0.14)',
              boxShadow: isLightTheme
                ? 'inset 0 1px 2px rgba(255,255,255,0.98), 0 6px 20px rgba(56,80,120,0.12)'
                : 'inset 0 1px 2px rgba(255,255,255,0.25), 0 6px 20px rgba(0,0,0,0.35)',
            }}
          >
            <TechBubble iconId="react" name="React" tint="#38bdf8" isLightTheme={isLightTheme} />
            <TechBubble iconId="next" name="Next.js" tint="#64748b" isLightTheme={isLightTheme} />
            <TechBubble iconId="node" name="Node.js" tint="#5fa04e" isLightTheme={isLightTheme} />
            <TechBubble iconId="mongo" name="MongoDB" tint="#47a248" isLightTheme={isLightTheme} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

// ─── CTA Action Buttons ───────────────────────────────────────────────────────

interface CTAButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  index: number;
  isLightTheme: boolean;
}

function CTAButton({ children, onClick, variant = 'ghost', index, isLightTheme }: CTAButtonProps) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const isPrimary = variant === 'primary';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.65 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative inline-block"
    >
      {/* Intense Cyan/Electric Glow halo behind View Projects button */}
      {isPrimary && (
        <div
          className="absolute -inset-1.5 rounded-full pointer-events-none transition-opacity duration-300"
          style={{
            background: isLightTheme
              ? 'radial-gradient(circle at center, rgba(56,189,248,0.34) 0%, rgba(14,165,233,0.2) 50%, transparent 75%)'
              : 'radial-gradient(circle at center, rgba(56,189,248,0.5) 0%, rgba(14,165,233,0.3) 50%, transparent 75%)',
            filter: 'blur(12px)',
            opacity: hover ? 1 : 0.85,
          }}
        />
      )}

      <motion.button
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onMouseDown={() => setPress(true)}
        onMouseUp={() => setPress(false)}
        onClick={() => {
          playHeroClick();
          onClick?.();
        }}
        animate={{ scale: press ? 0.96 : hover ? 1.03 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className="relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-semibold tracking-wide overflow-hidden select-none cursor-pointer"
        style={{
          background: isPrimary
            ? isLightTheme
              ? hover
                ? 'linear-gradient(135deg, rgba(125,211,252,0.56) 0%, rgba(186,230,253,0.45) 100%)'
                : 'linear-gradient(135deg, rgba(186,230,253,0.48) 0%, rgba(224,242,254,0.38) 100%)'
              : hover
                ? 'linear-gradient(135deg, rgba(14,116,144,0.6) 0%, rgba(2,132,199,0.48) 100%)'
                : 'linear-gradient(135deg, rgba(14,116,144,0.45) 0%, rgba(2,132,199,0.35) 100%)'
            : isLightTheme
              ? hover
                ? 'linear-gradient(150deg, rgba(255,255,255,0.86) 0%, rgba(226,237,250,0.7) 100%)'
                : 'linear-gradient(150deg, rgba(255,255,255,0.72) 0%, rgba(238,243,250,0.58) 100%)'
              : hover
                ? 'linear-gradient(150deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 100%)'
                : 'linear-gradient(150deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
          backdropFilter: 'blur(24px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
          border: isPrimary
            ? isLightTheme ? '1.2px solid rgba(125,211,252,0.92)' : '1.2px solid rgba(56,189,248,0.75)'
            : isLightTheme ? '1.2px solid rgba(255,255,255,0.95)' : '1.2px solid rgba(255,255,255,0.22)',
          boxShadow: isLightTheme
            ? isPrimary
              ? hover
                ? '0 0 35px rgba(14,165,233,0.38), 0 0 60px rgba(56,189,248,0.2), inset 0 1px 2px rgba(255,255,255,1)'
                : '0 0 28px rgba(14,165,233,0.3), 0 0 50px rgba(56,189,248,0.16), inset 0 1px 2px rgba(255,255,255,1)'
              : hover
                ? '0 14px 32px rgba(63,85,126,0.18), inset 0 1px 2px rgba(255,255,255,1)'
                : '0 10px 24px rgba(63,85,126,0.14), inset 0 1px 2px rgba(255,255,255,0.98)'
            : isPrimary
              ? hover
                ? '0 0 35px rgba(14,165,233,0.85), 0 0 60px rgba(56,189,248,0.45), inset 0 1px 2px rgba(255,255,255,0.8)'
                : '0 0 28px rgba(14,165,233,0.7), 0 0 50px rgba(56,189,248,0.35), inset 0 1px 2px rgba(255,255,255,0.65)'
              : hover
                ? '0 14px 32px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,255,255,0.5)'
                : '0 10px 24px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.35)',
          color: isLightTheme ? '#142033' : '#ffffff',
        }}
      >
        {/* Specular top highlight for Download Resume */}
        {!isPrimary && (
          <div
            className="absolute top-0 left-6 right-6 h-[1.5px] pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)',
              opacity: hover ? 1 : 0.75,
            }}
          />
        )}
        <span className="relative z-10">{children}</span>
        {isPrimary ? (
          <ArrowUpRight className="relative z-10 w-4 h-4" />
        ) : (
          <FileDown className="relative z-10 w-4 h-4" />
        )}
      </motion.button>
    </motion.div>
  );
}

// ─── Main Hero Section ───────────────────────────────────────────────────────

interface HeroProps {
  isVisible?: boolean;
  isLightTheme?: boolean;
}

export default function Hero({ isVisible = true, isLightTheme = false }: HeroProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    let lastTs = 0;
    const handleMouse = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastTs < 12) return;
      lastTs = now;
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / innerHeight - 0.5) * 2);
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [mouseX, mouseY]);

  const scrollToProjects = useCallback(() => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-5 sm:px-10 overflow-hidden select-none"
      style={{
        background: isLightTheme
          ? 'radial-gradient(ellipse at 30% 20%, #ffffff 0%, #f3f4f6 43%, #eaeff6 78%, #f1f5f9 100%)'
          : '#05070c',
      }}
    >
      {/* ── Fluid Organic Ambient Blobs (Exact 3D Shapes & Colors from Photo) ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-[5%] -left-[10%] w-[520px] h-[520px] rounded-full pointer-events-none"
          style={{
            background: isLightTheme
              ? 'radial-gradient(circle at 45% 45%, rgba(255,230,196,0.7) 0%, rgba(255,241,220,0.34) 45%, transparent 72%)'
              : 'radial-gradient(circle at 45% 45%, #132b6e 0%, #0d1e4c 45%, transparent 72%)',
            filter: 'blur(55px)',
          }}
          animate={{ x: [0, 14, 0], y: [0, -10, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          className="absolute top-[10%] right-[-8%] w-[700px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: isLightTheme
              ? 'radial-gradient(circle at 55% 45%, rgba(186,230,253,0.66) 0%, rgba(191,219,254,0.42) 40%, rgba(224,231,255,0.24) 65%, transparent 75%)'
              : 'radial-gradient(circle at 55% 45%, #1d4ed8 0%, #1e40af 40%, #172554 65%, transparent 75%)',
            filter: 'blur(50px)',
          }}
          animate={{ x: [0, -16, 0], y: [0, 12, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />

        <motion.div
          className="absolute top-[32%] right-[18%] w-[460px] h-[460px] rounded-full pointer-events-none"
          style={{
            background: isLightTheme
              ? 'radial-gradient(circle at 50% 50%, rgba(191,219,254,0.58) 0%, rgba(199,210,254,0.3) 42%, transparent 70%)'
              : 'radial-gradient(circle at 50% 50%, #2563eb 0%, #1e40af 42%, transparent 70%)',
            filter: 'blur(45px)',
          }}
          animate={{ x: [0, 10, 0], y: [0, -14, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />

        <motion.div
          className="absolute -bottom-[12%] right-[12%] w-[680px] h-[520px] rounded-full pointer-events-none"
          style={{
            background: isLightTheme
              ? 'radial-gradient(circle at 50% 50%, rgba(221,214,254,0.54) 0%, rgba(233,213,255,0.34) 38%, rgba(219,234,254,0.22) 62%, transparent 74%)'
              : 'radial-gradient(circle at 50% 50%, #581c87 0%, #4c1d95 38%, #3b0764 62%, transparent 74%)',
            filter: 'blur(48px)',
          }}
          animate={{ x: [0, -12, 0], y: [0, -10, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
      </div>

      {/* ── The 6 Exact Realistic Water Droplets from Reference Photo ── */}
      {/* Droplet 1: Left Upper */}
      <RealisticDroplet x="7.3%" y="27.5%" w={22} h={22} mouseX={mouseX} mouseY={mouseY} amp={8} dur={7.5} delay={0} isLightTheme={isLightTheme} />

      {/* Droplet 2: Left Mid Elongated */}
      <RealisticDroplet
        x="6.8%"
        y="47.5%"
        w={24}
        h={36}
        rotate={-18}
        isTeardrop
        mouseX={mouseX}
        mouseY={mouseY}
        amp={10}
        dur={8.5}
        delay={0.4}
        isLightTheme={isLightTheme}
      />

      {/* Droplet 3: Left Lower (Large round) */}
      <RealisticDroplet x="7.0%" y="86.5%" w={32} h={32} mouseX={mouseX} mouseY={mouseY} amp={12} dur={9} delay={0.8} isLightTheme={isLightTheme} />

      {/* Droplet 4: Top Mid (above Full Stack text) */}
      <RealisticDroplet x="60.5%" y="24.5%" w={14} h={18} mouseX={mouseX} mouseY={mouseY} amp={7} dur={6.5} delay={0.2} isLightTheme={isLightTheme} />

      {/* Droplet 5: Under Card (floating over purple zone) */}
      <RealisticDroplet x="58.2%" y="83.0%" w={18} h={18} mouseX={mouseX} mouseY={mouseY} amp={8} dur={7.8} delay={0.6} isLightTheme={isLightTheme} />

      {/* Droplet 6: Card Lower-Right */}
      <RealisticDroplet x="62.4%" y="91.0%" w={11} h={11} mouseX={mouseX} mouseY={mouseY} amp={6} dur={6.8} delay={1.1} isLightTheme={isLightTheme} />

      {/* Sparkle Star Glint (Bottom-Right Corner) */}
      <div
        className="absolute pointer-events-none"
        style={{ left: '89.3%', top: '83.0%' }}
      >
        <svg width={28} height={28} viewBox="0 0 24 24" fill={isLightTheme ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.7)'} style={{ filter: isLightTheme ? 'drop-shadow(0 0 7px rgba(125,211,252,0.6))' : undefined }}>
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
        </svg>
      </div>

      {/* ── Main Layout: Hero Typography (Left) + Identity Card (Right) ── */}
      <div className="max-w-[860px] w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)] gap-10 lg:gap-8 items-center relative z-10">
        {/* Left Column: Headline, Subtitle, Support Text, Action Buttons */}
        <div className="flex flex-col items-start text-left space-y-4 sm:space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <h1 className={`text-4xl sm:text-6xl ${isLightTheme ? 'lg:text-[68px] xl:text-[74px]' : 'lg:text-[50px] xl:text-[52px]'} font-bold tracking-tight font-sans leading-[1.08] ${isLightTheme ? 'text-[#171b2d]' : 'text-white'}`}>
              Hi, I&rsquo;m <br className={isLightTheme ? 'hidden lg:block' : 'hidden'} />Pranay Parmar.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.36 }}
          >
            <h2 className={`text-2xl sm:text-4xl lg:text-[44px] font-normal tracking-tight font-sans leading-tight ${isLightTheme ? 'text-[#6b7280]' : 'text-[#94a3b8]'}`}>
              Full Stack Web Developer
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            className="max-w-lg pt-2"
          >
            <p className={`text-base sm:text-xl font-normal leading-relaxed ${isLightTheme ? 'text-[#293548]' : 'text-[#a1aab9]'}`}>
              Building modern, scalable and intelligent web experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.62 }}
            className="flex flex-wrap items-center gap-4 sm:gap-5 pt-4"
          >
            <CTAButton variant="primary" onClick={scrollToProjects} index={0} isLightTheme={isLightTheme}>
              View Projects
            </CTAButton>
            <CTAButton variant="ghost" onClick={scrollToContact} index={1} isLightTheme={isLightTheme}>
              Download Resume
            </CTAButton>
          </motion.div>
        </div>

        {/* Right Column: "Identity & Skills" Card */}
        <div className="flex justify-center relative">
          <IdentityCard mouseX={mouseX} mouseY={mouseY} isVisible={isVisible} isLightTheme={isLightTheme} />
        </div>
      </div>
    </section>
  );
}