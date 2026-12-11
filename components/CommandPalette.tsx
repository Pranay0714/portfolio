'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, ArrowRight, User, Folder, Award, Mail, Code, Sparkles, X } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  isLightTheme?: boolean;
}

export default function CommandPalette({ isOpen, onClose, isLightTheme = false }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const navigateTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
    setQuery('');
    setSelectedIndex(0);
    onClose();
  };

  const commands = [
    {
      id: 'about',
      title: 'Jump to About Section',
      subtitle: 'Apple-style editorial & engineering philosophy',
      icon: <User className="w-4 h-4 text-cyan-400" />,
      action: () => {
        navigateTo('about');
      },
    },
    {
      id: 'skills',
      title: 'View Skills Ecosystem',
      subtitle: 'Translucent tech bubbles & proficiency stack',
      icon: <Code className="w-4 h-4 text-purple-400" />,
      action: () => {
        navigateTo('skills');
      },
    },
    {
      id: 'projects',
      title: 'Explore Projects Showcase',
      subtitle: 'Aether OS, Vortex Capital, Lumina Engine',
      icon: <Folder className="w-4 h-4 text-pink-400" />,
      action: () => {
        navigateTo('projects');
      },
    },
    {
      id: 'experience',
      title: 'Career Trajectory & Experience',
      subtitle: 'Senior Lead, UI Architect & Specialist timeline',
      icon: <Award className="w-4 h-4 text-amber-400" />,
      action: () => {
        navigateTo('experience');
      },
    },
    {
      id: 'contact',
      title: 'Send Contact Message',
      subtitle: 'Open liquid glass contact form directly',
      icon: <Mail className="w-4 h-4 text-emerald-400" />,
      action: () => {
        navigateTo('contact');
      },
    },
  ];

  const filteredCommands = commands.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or page
        }
      }
      if (isOpen) {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
        }
        if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
          e.preventDefault();
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, filteredCommands, selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto px-3 py-6 backdrop-blur-xl sm:px-4 sm:pt-24"
          style={{ background: isLightTheme ? 'rgba(26,39,59,0.34)' : 'rgba(0,0,0,0.78)' }}
        >
          <motion.div
            initial={{ scale: 0.95, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-3xl"
            style={{
              background: isLightTheme
                ? 'linear-gradient(145deg, rgba(255,255,255,0.98), rgba(239,244,251,0.97))'
                : 'linear-gradient(145deg, rgba(15,23,42,0.98), rgba(5,9,19,0.98))',
              borderColor: isLightTheme ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.18)',
              boxShadow: isLightTheme
                ? '0 28px 80px rgba(28,44,70,0.28), inset 0 1px 2px rgba(255,255,255,1)'
                : '0 28px 80px rgba(0,0,0,0.62), inset 0 1px 2px rgba(255,255,255,0.18)',
            }}
          >
            {/* Search Input Bar */}
            <div
              className="flex items-center px-4 py-3.5 border-b gap-3"
              style={{ borderColor: isLightTheme ? 'rgba(71,85,105,0.16)' : 'rgba(255,255,255,0.1)' }}
            >
              <Search className={`w-5 h-5 ${isLightTheme ? 'text-sky-700' : 'text-cyan-400'}`} />
              <input
                type="text"
                autoFocus
                placeholder="Type a command or search portfolio..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className={`w-full bg-transparent text-sm focus:outline-none ${
                  isLightTheme ? 'text-slate-900 placeholder-slate-500' : 'text-white placeholder-slate-400'
                }`}
              />
              <kbd
                className="px-2 py-1 text-[10px] rounded font-mono border"
                style={{
                  color: isLightTheme ? '#475569' : '#94a3b8',
                  background: isLightTheme ? 'rgba(226,232,240,0.75)' : 'rgba(255,255,255,0.1)',
                  borderColor: isLightTheme ? 'rgba(100,116,139,0.24)' : 'rgba(255,255,255,0.1)',
                }}
              >
                ESC
              </kbd>
            </div>

            {/* Commands List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={cmd.id}
                      onClick={cmd.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className="w-full flex items-center justify-between p-3 rounded-xl transition-all text-left border"
                      style={{
                        background: isSelected
                          ? isLightTheme
                            ? 'linear-gradient(90deg, rgba(186,230,253,0.52), rgba(221,214,254,0.34))'
                            : 'linear-gradient(90deg, rgba(6,182,212,0.2), rgba(168,85,247,0.2))'
                          : isLightTheme ? 'transparent' : 'transparent',
                        borderColor: isSelected
                          ? isLightTheme ? 'rgba(14,116,144,0.38)' : 'rgba(34,211,238,0.4)'
                          : 'transparent',
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className="p-2 rounded-lg border"
                          style={{
                            background: isLightTheme ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.05)',
                            borderColor: isLightTheme ? 'rgba(100,116,139,0.16)' : 'rgba(255,255,255,0.1)',
                          }}
                        >
                          {cmd.icon}
                        </div>
                        <div className="min-w-0">
                          <div className={`text-sm font-bold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>{cmd.title}</div>
                          <div className={`text-xs leading-relaxed ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>{cmd.subtitle}</div>
                        </div>
                      </div>
                      <ArrowRight className={`ml-3 h-4 w-4 shrink-0 ${
                        isSelected
                          ? isLightTheme ? 'text-sky-700 translate-x-1' : 'text-cyan-400 translate-x-1'
                          : isLightTheme ? 'text-slate-400' : 'text-slate-600'
                      } transition-all`} />
                    </button>
                  );
                })
              ) : (
                <div className={`py-8 text-center text-xs font-mono ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
                  No matching commands found.
                </div>
              )}
            </div>

            {/* Footer */}
            <div
              className="px-4 py-2.5 border-t flex items-center justify-between text-[11px] font-mono"
              style={{
                color: isLightTheme ? '#64748b' : '#94a3b8',
                background: isLightTheme ? 'rgba(226,232,240,0.45)' : 'rgba(255,255,255,0.05)',
                borderColor: isLightTheme ? 'rgba(71,85,105,0.16)' : 'rgba(255,255,255,0.1)',
              }}
            >
              <span className="hidden sm:inline">USE ARROWS TO NAVIGATE</span>
              <span className={`flex items-center gap-1 ${isLightTheme ? 'text-sky-700' : 'text-cyan-400'}`}>
                <Sparkles className="w-3 h-3" /> PORTFOLIO ⌘K
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
