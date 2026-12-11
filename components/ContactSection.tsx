'use client';
import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Github, Linkedin, Copy, Check, Send } from 'lucide-react';

const email = 'pranayparmar2005@gmail.com';
export default function ContactSection() {
  const reducedMotion = useReducedMotion();
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const reply = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !reply || !subject || !message) { setStatus('Please complete all fields with your details.'); return; }
    const body = `Hi Pranay,\n\n${message}\n\nFrom: ${name}\nReply to: ${reply}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('Your email app should open with your message. Review it and press Send there. If it doesn’t open, use the email link or copy the address below.');
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); setStatus('Email address copied.'); }
    catch { setStatus('Please copy the email address shown above.'); }
  }
  return <><section id="contact" className="contact-section">
    <div className="contact-grid">
      <div className="contact-intro"><span className="contact-eyebrow">HAVE SOMETHING IN MIND?</span><h2>Get in touch<span>.</span><br/><em>Let’s build it.</em></h2><p>A project idea, an opportunity, or a conversation about web development — I’d love to hear from you.</p>
        <div className="contact-email"><Mail size={21} aria-hidden="true"/><a href={`mailto:${email}`}>{email}</a><button type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={18}/> : <Copy size={18}/>}</button></div>
        <nav aria-label="Contact links"><a href="https://github.com/Pranay0714" target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true"/>GitHub</a><a href="https://www.linkedin.com/in/pranay-parmar-717b8334b/" target="_blank" rel="noopener noreferrer"><Linkedin size={18} aria-hidden="true"/>LinkedIn</a><a href="/resume.pdf" download>Download resume</a></nav>
      </div>
      <form className="contact-form" onSubmit={submit}><h3>Start a conversation</h3><p>Tell me a little about what you have in mind.</p><div className="contact-fields"><label>Your name<input name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="alex@example.com" required maxLength={254}/></label></div><label>Subject<input name="subject" placeholder="A project, an opportunity, or just hello" required maxLength={160}/></label><label>Your message<textarea name="message" placeholder="What would you like to work on together?" rows={5} required maxLength={3000}/></label><div className="contact-submit"><button type="submit"><Send size={18} aria-hidden="true"/>Compose email</button><span>Opens in your email app.<br/>You’ll send the message from there.</span></div></form>
    </div><p className="contact-status" role="status">{status}</p></section><footer className="signature-footer" aria-label="Portfolio closing">
      <div className="signature-topline"><span>UNTIL THE NEXT IDEA.</span><span>Pranay Parmar · Full stack developer</span></div>
      <motion.div className="signature-wordmark" initial={{opacity:0,y:reducedMotion ? 0 : 22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.4}} transition={{duration:.7}}>
        <svg viewBox="0 0 1000 225" role="img" aria-label="Pranay Parmar" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="footer-signature-ink" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="var(--signature-start)"/><stop offset="55%" stopColor="var(--signature-mid)"/><stop offset="100%" stopColor="var(--signature-end)"/></linearGradient></defs>
          <motion.text x="0" y="192" textLength="995" lengthAdjust="spacingAndGlyphs" fill="url(#footer-signature-ink)" stroke="var(--signature-start)" strokeWidth=".65" strokeDasharray="1400" initial={{strokeDashoffset:reducedMotion ? 0 : 1400,fillOpacity:reducedMotion ? 1 : 0}} whileInView={{strokeDashoffset:0,fillOpacity:1}} viewport={{once:true,amount:.4}} transition={{strokeDashoffset:{duration:2,ease:'easeOut'},fillOpacity:{duration:1,delay:reducedMotion ? 0 : .55}}}>PRANAY</motion.text>
        </svg>
      </motion.div>
      <div className="signature-caption"><span>Thoughtful interfaces. Connected experiences.</span><a href="#projects">One more look at the work?</a></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Pranay Parmar</span><a href="#main">Back to top</a></div>
  </footer></>;
}
