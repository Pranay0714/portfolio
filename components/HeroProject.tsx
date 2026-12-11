'use client';
import { useState } from 'react';
import { BookOpen, Sparkles, ShieldCheck, Check } from 'lucide-react';
const drafts = {
  Original: 'I think it would be good if we could build a simpler way for people to capture their ideas.',
  Refined: 'Let’s build a simpler way to capture ideas.',
};
export default function HeroProject() {
  const [mode, setMode] = useState<'Original' | 'Refined'>('Original');
  return <div className="hero-feature hero-thinknotes">
    <div className="hero-feature-label"><span>FEATURED PROJECT</span><span>MERN + Gemini</span></div>
    <div className="hero-editor">
      <div className="hero-editor-bar"><span className="hero-editor-brand"><BookOpen size={20} aria-hidden="true"/>ThinkNotes</span><span className="hero-editor-meta"><ShieldCheck size={14} aria-hidden="true"/>Private by design</span></div>
      <div className="hero-editor-content">
        <span className="hero-note-date">CAPTURE. REFINE. KEEP.</span>
        <h2>Your thoughts.<br/><em>A little clearer.</em></h2>
        <div className="hero-note-example"><div className="hero-note-example-label"><span>Product idea</span><span>Sample note</span></div><div className="hero-draft" aria-live="polite"><p key={mode}>{drafts[mode]}</p></div><div className="hero-note-result"><span>{mode==='Refined' ? <Check size={14} aria-hidden="true"/> : <BookOpen size={14} aria-hidden="true"/>}{mode==='Refined' ? 'A clearer, shorter draft' : 'Every idea starts somewhere'}</span></div></div>
        <div className="hero-edit-toolbar"><span><Sparkles size={16} aria-hidden="true"/>Try the example</span><div role="group" aria-label="Compare example drafts">{(['Original','Refined'] as const).map(label=><button type="button" key={label} onClick={()=>setMode(label)} aria-pressed={mode===label}>{label==='Refined' ? 'Refine it' : 'Original'}</button>)}</div></div>
        <p className="hero-example-caption">Illustrative demo of the editing workflow.</p>
      </div>
      <div className="hero-project-capabilities"><span>Private notebooks</span><span>AI text editing</span><span>Full-stack build</span></div>
    </div>
    <div className="hero-feature-footer"><div><strong>From rough thought to ready.</strong><p>A personal notebook with AI-assisted editing.</p></div></div>
    <div className="hero-project-actions"><a className="hero-project-live" href="https://thinknotes-70dp.onrender.com/" target="_blank" rel="noopener noreferrer">Open ThinkNotes</a><a href="#thinknotes">Explore the build</a></div>
  </div>;
}
