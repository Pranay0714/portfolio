'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onFinish?: () => void;
}

export default function Loader({ onFinish }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 1. Loading Counter Logic (0% -> 100%) - Ultra Fast Load
  useEffect(() => {
    const duration = 300; // 300ms fast load
    const intervalTime = 15;
    const increment = 100 / (duration / intervalTime);
    const finishFallback = setTimeout(() => setProgress(100), 900);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment + Math.random() * 5;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => {
      clearInterval(timer);
      clearTimeout(finishFallback);
    };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        setIsFinished(true);
        if (onFinish) onFinish();
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [progress, onFinish]);

  // 2. 3D Rotating Geometric Crystalline Wireframe Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    // Golden Ratio for 3D Icosahedron Vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const scale = 58;

    const vertices: [number, number, number][] = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ].map(([x, y, z]) => [x * scale / phi, y * scale / phi, z * scale / phi]);

    const edges: [number, number][] = [
      [0, 1], [0, 5], [0, 7], [0, 10], [0, 11],
      [1, 5], [1, 7], [1, 8], [1, 9],
      [2, 3], [2, 4], [2, 6], [2, 10], [2, 11],
      [3, 4], [3, 6], [3, 8], [3, 9],
      [4, 5], [4, 9], [4, 11],
      [5, 9], [5, 11],
      [6, 7], [6, 8], [6, 10],
      [7, 8], [7, 10],
      [8, 9], [10, 11]
    ];

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      angleX += 0.008;
      angleY += 0.012;
      angleZ += 0.004;

      const cosX = Math.cos(angleX), sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
      const cosZ = Math.cos(angleZ), sinZ = Math.sin(angleZ);

      const rotatedVertices = vertices.map(([x, y, z]) => {
        // Rotate X
        let y1 = y * cosX - z * sinX;
        let z1 = y * sinX + z * cosX;
        // Rotate Y
        let x2 = x * cosY + z1 * sinY;
        let z2 = -x * sinY + z1 * cosY;
        // Rotate Z
        let x3 = x2 * cosZ - y1 * sinZ;
        let y3 = x2 * sinZ + y1 * cosZ;

        return { x: x3 + canvas.width / 2, y: y3 + canvas.height / 2, z: z2 };
      });

      // Sort edges by average depth (Z) for depth rendering
      const sortedEdges = [...edges].map(([i, j]) => {
        const p1 = rotatedVertices[i];
        const p2 = rotatedVertices[j];
        return { i, j, avgZ: (p1.z + p2.z) / 2 };
      }).sort((a, b) => a.avgZ - b.avgZ);

      // Draw wireframe edges with glowing light reflections
      sortedEdges.forEach(({ i, j, avgZ }) => {
        const p1 = rotatedVertices[i];
        const p2 = rotatedVertices[j];

        const alpha = Math.min(1, Math.max(0.2, (avgZ + scale) / (scale * 2) + 0.3));

        const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
        gradient.addColorStop(0, `rgba(224, 242, 254, ${alpha})`);
        gradient.addColorStop(0.5, `rgba(192, 132, 252, ${alpha * 0.95})`);
        gradient.addColorStop(1, `rgba(125, 211, 252, ${alpha})`);

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = gradient;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(192, 132, 252, ${alpha * 0.7})`;
        ctx.stroke();
      });

      // Draw vertex nodes
      rotatedVertices.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(224, 242, 254, 1)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="apple-liquid-glass-loader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.08,
            filter: 'blur(16px)',
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03050c] select-none overflow-hidden"
        >
          {/* Ambient Background Light Gradients (Dark Navy/Charcoal + Subtle Purple & Cyan Flares) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none" />
            <div className="absolute top-1/3 -right-32 w-[550px] h-[550px] bg-sky-900/10 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-indigo-950/20 rounded-full blur-[140px] pointer-events-none" />
          </div>

          {/* Central Container */}
          <div className="relative z-10 flex flex-col items-center justify-center">

            {/* Premium Apple-Style Refractive Translucent Glass Sphere */}
            <div className="relative w-[260px] h-[260px] sm:w-[280px] sm:h-[280px] flex items-center justify-center rounded-full">

              {/* Sphere Outer Glass Shadow & Atmospheric Glow */}
              <div className="absolute inset-0 rounded-full shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(147,197,253,0.12)] pointer-events-none" />

              {/* Refractive Glass Caustic Border Lighting */}
              <div 
                className="absolute inset-0 rounded-full p-[1.5px] pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(192,132,252,0.2) 30%, rgba(125,211,252,0.15) 60%, rgba(255,255,255,0.3) 100%)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />

              {/* Glass Sphere Lens Interior (Refraction & Specular Highlights) */}
              <div 
                className="absolute inset-0 rounded-full overflow-hidden backdrop-blur-[2px]"
                style={{
                  background: `
                    radial-gradient(circle at 50% 18%, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.03) 35%, transparent 70%),
                    radial-gradient(circle at 50% 85%, rgba(192, 132, 252, 0.12) 0%, rgba(0, 0, 0, 0.6) 80%),
                    linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(0, 0, 0, 0.5) 100%)
                  `,
                  boxShadow: `
                    inset 0 16px 24px -8px rgba(255, 255, 255, 0.35),
                    inset 0 -18px 30px rgba(0, 0, 0, 0.85),
                    inset 0 0 35px rgba(125, 211, 252, 0.1)
                  `
                }}
              >
                {/* Curved Specular Glare Reflection Bar */}
                <div 
                  className="absolute top-3 left-1/2 -translate-x-1/2 w-[70%] h-[35%] rounded-[100%] pointer-events-none opacity-80"
                  style={{
                    background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.0) 100%)',
                    filter: 'blur(1px)'
                  }}
                />
              </div>

              {/* Internal Rotating Geometric Crystalline Wireframe Canvas */}
              <canvas
                ref={canvasRef}
                width={260}
                height={260}
                className="relative z-10 pointer-events-none drop-shadow-[0_0_12px_rgba(192,132,252,0.4)]"
              />
            </div>

            {/* Typography: Pranay Parmar */}
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 text-2xl sm:text-3xl font-medium tracking-tight text-white/90 font-sans text-center"
            >
              Pranay Parmar
            </motion.h1>

            {/* Numerical Indicator: 0% → 100% */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-2 text-xs sm:text-sm font-mono tracking-widest text-[#a1a1aa] flex items-center gap-1.5"
            >
              <span className="text-slate-200 font-semibold">{Math.floor(progress)}%</span>
              <span className="text-slate-500">→</span>
              <span className="text-slate-400">100%</span>
            </motion.div>

            {/* Liquid Glass Progress Pill Bar */}
            <div className="mt-4 w-[240px] sm:w-[280px] h-[5px] rounded-full bg-white/10 backdrop-blur-md border border-white/10 relative overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full relative"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              >
                {/* Sliding Light Beam Reflection */}
                <div className="absolute top-0 bottom-0 right-0 w-8 bg-white/80 rounded-full blur-[2px] shadow-[0_0_10px_#fff]" />
              </motion.div>
            </div>

          </div>

          {/* Four-Point Sparkle Icon in Bottom Right Corner */}
          <div className="absolute bottom-8 right-8 pointer-events-none">
            <svg
              className="w-5 h-5 text-white/40 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
