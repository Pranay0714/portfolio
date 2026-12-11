'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';

export default function PortfolioHeader() {
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState('');
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem('portfolio-theme'); } catch {}
    const enabled = saved === 'dark';
    setDark(enabled);
    document.documentElement.dataset.theme = enabled ? 'dark' : 'light';
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-18% 0px -55% 0px' });
    ['projects', 'about', 'skills', 'contact'].forEach(id => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);
  function toggleTheme() {
    const enabled = !dark;
    setDark(enabled);
    document.documentElement.dataset.theme = enabled ? 'dark' : 'light';
    try { localStorage.setItem('portfolio-theme', enabled ? 'dark' : 'light'); } catch {}
  }
  return <header className="portfolio-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); }
  }}>
    <motion.div className="reading-progress" style={{scaleX:scrollYProgress}} aria-hidden="true"/>
    <a className="brand" href="#main">Pranay Parmar<span>.</span></a>
    <div className="header-actions">
      <button className="header-icon theme-toggle" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={dark}>{dark ? <Sun size={20}/> : <Moon size={20}/>}</button>
      <button ref={menuButton} className="header-icon mobile-menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="portfolio-navigation" onClick={() => setOpen(!open)}>{open ? <X size={24}/> : <Menu size={24}/>}</button>
    </div>
    <nav id="portfolio-navigation" aria-label="Main navigation" className={open ? 'is-open' : ''} onClick={() => setOpen(false)}>{[['projects','Work'],['about','About'],['skills','Skills'],['contact','Contact']].map(([id,label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>)}<a href="/resume.pdf">Resume</a></nav>
  </header>;
}
