'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useSpring, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaPython,
  FaJava,
  FaGitAlt,
  FaDocker,
  FaAws,
  FaGithub,
} from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiFirebase,
  SiCplusplus,
  SiGo,
} from 'react-icons/si';
import { TbSql } from 'react-icons/tb';

/* ── Icon resolver ─────────────────────────────────────────────── */
function TechIcon({ id, size = 28 }: { id: string; size?: number }) {
  const s = size;
  switch (id) {
    case 'react':     return <FaReact     style={{ width: s, height: s, color: '#61DAFB' }} />;
    case 'next':      return <SiNextdotjs  style={{ width: s, height: s, color: '#ffffff' }} />;
    case 'ts':        return <SiTypescript style={{ width: s, height: s, color: '#3178C6' }} />;
    case 'tailwind':  return <SiTailwindcss style={{ width: s, height: s, color: '#38BDF8' }} />;
    case 'html':      return <FaHtml5     style={{ width: s, height: s, color: '#E34F26' }} />;
    case 'css':       return <FaCss3Alt   style={{ width: s, height: s, color: '#1572B6' }} />;
    case 'node':      return <FaNodeJs    style={{ width: s, height: s, color: '#5FA04E' }} />;
    case 'express':   return <SiExpress   style={{ width: s, height: s, color: '#ffffff' }} />;
    case 'python':    return <FaPython    style={{ width: s, height: s, color: '#3776AB' }} />;
    case 'go':        return <SiGo        style={{ width: s, height: s, color: '#00ACD7' }} />;
    case 'mongodb':   return <SiMongodb   style={{ width: s, height: s, color: '#47A248' }} />;
    case 'postgres':  return <SiPostgresql style={{ width: s, height: s, color: '#336791' }} />;
    case 'redis':     return <SiRedis     style={{ width: s, height: s, color: '#FF4438' }} />;
    case 'firebase':  return <SiFirebase  style={{ width: s, height: s, color: '#FFCA28' }} />;
    case 'js':        return <FaJs        style={{ width: s, height: s, color: '#F7DF1E' }} />;
    case 'cpp':       return <SiCplusplus style={{ width: s, height: s, color: '#00599C' }} />;
    case 'java':      return <FaJava      style={{ width: s, height: s, color: '#5382A1' }} />;
    case 'sql':       return <TbSql       style={{ width: s, height: s, color: '#F29111' }} />;
    case 'git':       return <FaGitAlt    style={{ width: s, height: s, color: '#F05032' }} />;
    case 'github':    return <FaGithub    style={{ width: s, height: s, color: '#ffffff' }} />;
    case 'docker':    return <FaDocker    style={{ width: s, height: s, color: '#2496ED' }} />;
    case 'aws':       return <FaAws       style={{ width: s, height: s, color: '#FF9900' }} />;
    case 'vscode':    return <VscVscode   style={{ width: s, height: s, color: '#007ACC' }} />;
    default:          return <div style={{ width: s, height: s, borderRadius: '50%', background: 'rgba(125,211,252,0.6)' }} />;
  }
}

/* ── Orbital bubble burst on click ──────────────────────────────── */
const ORBIT_COUNT = 8;
const ORBIT_RADII = [28, 36, 30, 40, 26, 38, 32, 44];
const ORBIT_SIZES = [5, 4, 6, 3.5, 5.5, 4, 6.5, 3];
const ORBIT_COLORS = [
  'rgba(125,211,252,0.9)',
  'rgba(192,132,252,0.85)',
  'rgba(255,255,255,0.9)',
  'rgba(56,189,248,0.85)',
  'rgba(216,180,254,0.8)',
  'rgba(165,243,252,0.9)',
  'rgba(255,255,255,0.8)',
  'rgba(99,102,241,0.85)',
];

interface BubbleParticle {
  id: number;
  angle: number;   // radians
  radius: number;
  size: number;
  color: string;
  delay: number;
}

/* ── Shimmer sweep animation via keyframes injected once ─────────── */
function useShimmerStyle() {
  useEffect(() => {
    if (document.getElementById('skill-shimmer-kf')) return;
    const style = document.createElement('style');
    style.id = 'skill-shimmer-kf';
    style.textContent = `
      @keyframes skillShimmerSweep {
        0%   { transform: translateX(-110%) skewX(-18deg); opacity: 0; }
        15%  { opacity: 1; }
        85%  { opacity: 1; }
        100% { transform: translateX(210%) skewX(-18deg); opacity: 0; }
      }
      @keyframes skillPulseRing {
        0%   { transform: scale(0.7); opacity: 0.9; }
        100% { transform: scale(1.65); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }, []);
}

/* ── Squircle Badge ─────────────────────────────────────────────── */
function SkillBadge({ iconId, label, index, isLight = false }: { iconId: string; label: string; index: number; isLight?: boolean }) {
  useShimmerStyle();

  const badgeRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [particles, setParticles] = useState<BubbleParticle[]>([]);
  const [isPressed, setIsPressed] = useState(false);

  /* Mouse-tracked shimmer position */
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const shimmerX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const shimmerY = useTransform(mouseY, [0, 1], ['0%', '100%']);

  /* 3-D tilt on hover */
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 280, damping: 22, mass: 0.5 });
  const tiltY = useSpring(rawTiltY, { stiffness: 280, damping: 22, mass: 0.5 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!badgeRef.current) return;
    const rect = badgeRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
    rawTiltX.set((py - 0.5) * -18);
    rawTiltY.set((px - 0.5) * 18);
  }, [mouseX, mouseY, rawTiltX, rawTiltY]);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    rawTiltX.set(0);
    rawTiltY.set(0);
  }, [rawTiltX, rawTiltY]);

  /* Click → orbital bubble burst */
  const handleClick = useCallback(() => {
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 160);

    const burst: BubbleParticle[] = Array.from({ length: ORBIT_COUNT }, (_, i) => ({
      id: Date.now() + i,
      angle: (i / ORBIT_COUNT) * Math.PI * 2,
      radius: ORBIT_RADII[i],
      size: ORBIT_SIZES[i],
      color: ORBIT_COLORS[i],
      delay: i * 0.025,
    }));
    setParticles(burst);
    setTimeout(() => setParticles([]), 900);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.55, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-1.5 select-none"
      style={{ minWidth: 64 }}
    >
      <motion.div
        ref={badgeRef}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onClick={handleClick}
        animate={{
          scale: isPressed ? 0.94 : hovered ? 1.1 : 1,
          y: hovered ? -4 : 0,
        }}
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: 'preserve-3d',
          perspective: '600px',
          width: 60,
          height: 60,
          borderRadius: 16,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          /* Glass base */
          background: hovered
            ? 'linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 55%, rgba(255,255,255,0.12) 100%)'
            : 'linear-gradient(145deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 55%, rgba(255,255,255,0.06) 100%)',
          backdropFilter: 'blur(14px) saturate(1.3)',
          WebkitBackdropFilter: 'blur(14px) saturate(1.3)',
          border: hovered
            ? '1px solid rgba(255,255,255,0.55)'
            : isLight ? '1px solid rgba(99,102,241,0.2)' : '1px solid rgba(255,255,255,0.18)',
          boxShadow: isPressed
            ? isLight ? '0 2px 10px rgba(99,102,241,0.15), inset 0 1px 1px rgba(255,255,255,0.5)' : '0 2px 10px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.25)'
            : hovered
            ? isLight ? '0 12px 32px rgba(99,102,241,0.14), inset 0 1px 2px rgba(255,255,255,0.95), 0 0 18px rgba(99,102,241,0.1)' : '0 12px 32px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,255,255,0.7), 0 0 22px rgba(125,211,252,0.18)'
            : isLight ? '0 4px 16px rgba(99,102,241,0.08), inset 0 1px 1px rgba(255,255,255,0.95)' : '0 4px 16px rgba(0,0,0,0.35), inset 0 1px 1px rgba(255,255,255,0.28)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        {/* ── Static top specular edge ── */}
        <div
          className="absolute top-0 left-2 right-2 h-[1px] pointer-events-none rounded-full"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)' }}
        />

        {/* ── Hover shimmer sweep ── */}
        {hovered && (
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ borderRadius: 16 }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-20%',
                left: 0,
                width: '55%',
                height: '140%',
                background: 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.0) 30%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0.0) 70%, transparent 100%)',
                animation: 'skillShimmerSweep 0.75s ease-in-out forwards',
                pointerEvents: 'none',
              }}
            />
          </div>
        )}

        {/* ── Hover: corner rainbow micro-glints ── */}
        {hovered && (
          <>
            <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(125,211,252,0.6) 60%, transparent 100%)', boxShadow: '0 0 6px rgba(255,255,255,0.8)' }}
            />
            <div className="absolute bottom-1.5 left-1.5 w-1 h-1 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(216,180,254,0.9) 0%, transparent 100%)', boxShadow: '0 0 5px rgba(192,132,252,0.7)' }}
            />
          </>
        )}

        {/* ── Hover pulse ring ── */}
        {hovered && (
          <div
            className="absolute inset-0 rounded-[16px] pointer-events-none"
            style={{
              border: '1.5px solid rgba(125,211,252,0.5)',
              animation: 'skillPulseRing 0.8s ease-out infinite',
            }}
          />
        )}

        {/* ── Icon ── */}
        <motion.div
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <TechIcon id={iconId} size={26} />
        </motion.div>

        {/* ── Orbital bubble burst on click ── */}
        <AnimatePresence>
          {particles.map((p) => {
            const tx = Math.cos(p.angle) * p.radius;
            const ty = Math.sin(p.angle) * p.radius;
            return (
              <motion.span
                key={p.id}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0, 1.3, 1, 0.4],
                  x: [0, tx * 0.6, tx],
                  y: [0, ty * 0.6, ty],
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.72, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
                className="absolute rounded-full pointer-events-none z-50"
                style={{
                  width: p.size,
                  height: p.size,
                  left: '50%',
                  top: '50%',
                  marginLeft: -(p.size / 2),
                  marginTop: -(p.size / 2),
                  background: p.color,
                  boxShadow: `0 0 ${p.size * 2.5}px ${p.color}`,
                  border: '0.5px solid rgba(255,255,255,0.5)',
                }}
              />
            );
          })}
        </AnimatePresence>

        {/* ── Central click flash ── */}
        <AnimatePresence>
          {isPressed && (
            <motion.div
              key="flash"
              initial={{ opacity: 0.7, scale: 0.3 }}
              animate={{ opacity: 0, scale: 1.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="absolute inset-0 rounded-[16px] pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(125,211,252,0.55) 0%, rgba(192,132,252,0.3) 50%, transparent 75%)',
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Label */}
      <motion.span
        animate={{ opacity: hovered ? 1 : 0.72, y: hovered ? 0 : 0 }}
        transition={{ duration: 0.2 }}
        className="text-[10.5px] font-medium text-center leading-tight"
        style={{ color: isLight ? (hovered ? '#0f172a' : '#475569') : (hovered ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.72)'), letterSpacing: '0.01em', maxWidth: 68 }}
      >
        {label}
      </motion.span>
    </motion.div>
  );
}

/* ── Bento Panel ────────────────────────────────────────────────── */
interface PanelProps {
  title: string;
  skills: { iconId: string; label: string }[];
  delay?: number;
  className?: string;
  isLight?: boolean;
}

function BentoPanel({ title, skills, delay = 0, className = '', isLight = false }: PanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const tiltX = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });

  const handleMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    (tiltX as any).set(py * -4);
    (tiltY as any).set(px * 4);
  }, [tiltX, tiltY]);

  const handleLeave = useCallback(() => {
    (tiltX as any).set(0);
    (tiltY as any).set(0);
  }, [tiltX, tiltY]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: tiltX,
        rotateY: tiltY,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      className={`relative rounded-[24px] p-5 sm:p-6 overflow-hidden group ${className}`}
    >
      {/* Glass base */}
      <div
        className="absolute inset-0 rounded-[24px]"
        style={{
          background: isLight
            ? 'linear-gradient(160deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.55) 60%, rgba(238,242,255,0.62) 100%)'
            : 'linear-gradient(160deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 60%, rgba(255,255,255,0.05) 100%)',
          backdropFilter: 'blur(48px) saturate(1.3)',
          WebkitBackdropFilter: 'blur(48px) saturate(1.3)',
          border: isLight ? '1px solid rgba(255,255,255,0.95)' : '1px solid rgba(255,255,255,0.14)',
          boxShadow: isLight
            ? '0 20px 50px rgba(99,102,241,0.1), inset 0 1px 1.5px rgba(255,255,255,1)'
            : '0 20px 50px rgba(0,0,0,0.55), inset 0 1px 1.5px rgba(255,255,255,0.38)',
        }}
      />
      {/* Top specular highlight */}
      <div
        className="absolute top-0 left-8 right-8 h-[1.5px] pointer-events-none rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), rgba(125,211,252,0.5), transparent)', boxShadow: '0 0 10px rgba(255,255,255,0.5)' }}
      />

      <div className="relative z-10">
        {/* Panel title */}
        <div
          className="text-[17px] font-bold mb-4 tracking-tight"
          style={{ color: isLight ? '#0f172a' : 'rgba(255,255,255,0.92)', fontFamily: 'system-ui, -apple-system, sans-serif' }}
        >
          {title}
        </div>
        {/* Badges row */}
        <div className="flex flex-wrap items-start gap-x-3 gap-y-4">
          {skills.map((skill, i) => (
            <SkillBadge
              key={skill.iconId}
              iconId={skill.iconId}
              label={skill.label}
              index={i}
              isLight={isLight}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Floating Droplet ───────────────────────────────────────────── */
function Droplet({ style, animY, animX, duration, delay }: {
  style: React.CSSProperties;
  animY: number[];
  animX: number[];
  duration: number;
  delay: number;
}) {
  return (
    <motion.div
      animate={{ y: animY, x: animX }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
      className="absolute pointer-events-none"
      style={{
        borderRadius: '50%',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        border: '1px solid rgba(255,255,255,0.35)',
        background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 60%, transparent 100%)',
        boxShadow: '0 0 14px rgba(255,255,255,0.18), inset 0 1px 2px rgba(255,255,255,0.35)',
        ...style,
      }}
    />
  );
}

/* ── Main Skills Section ────────────────────────────────────────── */
const FRONTEND = [
  { iconId: 'react',    label: 'React' },
  { iconId: 'next',     label: 'Next.js' },
  { iconId: 'ts',       label: 'TypeScript' },
  { iconId: 'tailwind', label: 'Tailwind CSS' },
  { iconId: 'html',     label: 'HTML5' },
  { iconId: 'css',      label: 'CSS3' },
];

const BACKEND = [
  { iconId: 'node',    label: 'Node.js' },
  { iconId: 'express', label: 'Express' },
  { iconId: 'python',  label: 'Python' },
  { iconId: 'go',      label: 'Go' },
];

const DATABASE = [
  { iconId: 'mongodb',  label: 'MongoDB' },
  { iconId: 'postgres', label: 'PostgreSQL' },
  { iconId: 'redis',    label: 'Redis' },
  { iconId: 'firebase', label: 'Firebase' },
];

const PROGRAMMING = [
  { iconId: 'js',   label: 'JavaScript' },
  { iconId: 'cpp',  label: 'C++' },
  { iconId: 'java', label: 'Java' },
  { iconId: 'sql',  label: 'SQL' },
];

const TOOLS = [
  { iconId: 'git',    label: 'Git' },
  { iconId: 'github', label: 'GitHub' },
  { iconId: 'docker', label: 'Docker' },
  { iconId: 'aws',    label: 'AWS' },
  { iconId: 'vscode', label: 'VS Code' },
];

export default function Skills({ isLightTheme = false }: { isLightTheme?: boolean }) {
  const isLight = isLightTheme;
  return (
    <section
      id="skills"
      className="relative min-h-screen py-24 px-5 sm:px-10 overflow-hidden select-none"
      style={{
        background: isLight
          ? 'linear-gradient(125deg, #f3f4f6 0%, #f1f3f8 52%, #eaeff6 100%)'
          : '#05070c',
      }}
    >
      {/* ── Ambient blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute"
          style={{
            top: '-10%', right: '-5%',
            width: 520, height: 520,
            borderRadius: '50%',
            background: isLight
              ? 'radial-gradient(circle, rgba(186,230,253,0.55) 0%, rgba(196,181,253,0.25) 50%, transparent 75%)'
              : 'radial-gradient(circle, rgba(30,30,80,0.85) 0%, rgba(10,15,50,0.5) 50%, transparent 75%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute"
          style={{
            top: '30%', left: '-8%',
            width: 480, height: 480,
            borderRadius: '50%',
            background: isLight
              ? 'radial-gradient(circle, rgba(221,214,254,0.5) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(55,20,90,0.6) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: '5%', right: '15%',
            width: 380, height: 380,
            borderRadius: '50%',
            background: isLight
              ? 'radial-gradient(circle, rgba(186,230,253,0.45) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(15,40,80,0.7) 0%, transparent 70%)',
            filter: 'blur(70px)',
          }}
        />
        <div
          className="absolute"
          style={{
            top: '55%', left: '40%',
            width: 300, height: 300,
            borderRadius: '50%',
            background: isLight
              ? 'radial-gradient(circle, rgba(253,230,138,0.22) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(20,20,70,0.5) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* ── Floating droplets ── */}
      <Droplet style={{ width: 18, height: 18, top: '18%', left: '4%' }}    animY={[0,-14,0]} animX={[0,5,0]}   duration={7}   delay={0} />
      <Droplet style={{ width: 12, height: 12, top: '38%', left: '12%' }}   animY={[0,10,0]}  animX={[0,-4,0]}  duration={8.5} delay={1.2} />
      <Droplet style={{ width: 22, height: 22, bottom: '20%', left: '7%' }} animY={[0,-10,0]} animX={[0,6,0]}   duration={9}   delay={0.6} />
      <Droplet style={{ width: 14, height: 14, top: '60%', right: '8%' }}   animY={[0,12,0]}  animX={[0,-5,0]}  duration={7.5} delay={2} />
      <Droplet style={{ width: 10, height: 10, top: '75%', left: '48%' }}   animY={[0,-8,0]}  animX={[0,3,0]}   duration={6.5} delay={0.3} />
      <Droplet style={{ width: 16, height: 16, bottom: '10%', right: '30%'}} animY={[0,9,0]}  animX={[0,-3,0]}  duration={8}   delay={1.8} />

      {/* ── Sparkle ── */}
      <motion.div
        animate={{ y: [0, 14, 0], rotate: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute pointer-events-none"
        style={{ bottom: '12%', right: '5%' }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill={isLight ? 'rgba(99,102,241,0.45)' : 'rgba(255,255,255,0.5)'} style={{ filter: isLight ? 'drop-shadow(0 0 8px rgba(99,102,241,0.4))' : 'drop-shadow(0 0 10px rgba(255,255,255,0.6))' }}>
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
        </svg>
      </motion.div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-[1100px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <h2
            className="text-5xl sm:text-6xl font-bold tracking-tight leading-none mb-2"
            style={{
              color: isLight ? '#0f172a' : '#ffffff',
              fontFamily: 'system-ui, -apple-system, "SF Pro Display", sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            Skills
          </h2>
          <p
            className="text-sm sm:text-base"
            style={{ color: isLight ? 'rgba(30,41,59,0.58)' : 'rgba(255,255,255,0.52)', fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            Modern technologies and tools powering scalable digital experiences.
          </p>
        </motion.div>

        {/* ── 5-Panel Bento Grid ── */}
        <div className="flex flex-col gap-4">

          {/* Row 1: Frontend (wider) + Backend */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.42fr_1fr] gap-4">
            <BentoPanel title="Frontend" skills={FRONTEND} delay={0.05} isLight={isLight} />
            <BentoPanel title="Backend"  skills={BACKEND}  delay={0.12} isLight={isLight} />
          </div>

          {/* Row 2: Database + Programming + Tools & Cloud (3 equal) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <BentoPanel title="Database"      skills={DATABASE}     delay={0.18} isLight={isLight} />
            <BentoPanel title="Programming"   skills={PROGRAMMING}  delay={0.24} isLight={isLight} />
            <BentoPanel title="Tools & Cloud" skills={TOOLS}        delay={0.30} isLight={isLight} />
          </div>

        </div>
      </div>
    </section>
  );
}
