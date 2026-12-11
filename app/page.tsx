'use client';
import { motion, MotionConfig } from 'framer-motion';
import AdditionalProjects, { projects } from '@/components/AdditionalProjects';
import ProjectCarousel from '@/components/ProjectCarousel';
import ContactSection from '@/components/ContactSection';
import AboutSection from '@/components/AboutSection';
import HeroProject from '@/components/HeroProject';
import PortfolioHeader from '@/components/PortfolioHeader';
import SkillChip from '@/components/SkillChip';
import EffectChip from '@/components/EffectChip';
import { BookOpen, Code2, Trophy, Award, PanelsTopLeft, Database, Wrench } from 'lucide-react';

const selectedProjects = ['coldvault', 'wordglow', 'blog-app']
  .map(id => projects.find(project => project.id === id)!);
const carouselProjects = [
  { id: 'thinknotes', name: 'ThinkNotes' },
  { id: 'influbid', name: 'Influbid' },
  ...selectedProjects.map(({ id, name }) => ({ id, name })),
];

function WritingPreview() {
  return <figure className="thinknotes-live-preview">
    <a href="https://thinknotes-70dp.onrender.com/" target="_blank" rel="noopener noreferrer" aria-label="Open ThinkNotes live application (opens in a new tab)">
      <img src="/images/thinknotes-live.jpg" width="1348" height="1679" alt="ThinkNotes live homepage with a black and gold interface, Organize Your Thoughts headline, and note-taking features" loading="lazy"/>
    </a>
  </figure>;
}

export default function Home() {
  return <MotionConfig reducedMotion="user"><motion.div className="wrap" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.65}}><a className="skip" href="#main">Skip to content</a>
    <PortfolioHeader/>
    <main id="main"><section className="hero" aria-labelledby="hero-title">
      <div className="hero-topline"><span>FULL STACK DEVELOPER</span><span>BASED IN INDORE, INDIA</span></div>
      <div className="hero-composition">
        <div className="intro">
          <div className="identity"><span>Hey, I’m Pranay.</span></div>
          <h1 id="hero-title">Ideas into<br/><em>interfaces.</em><br/>And beyond.</h1>
          <p>I build full-stack web applications with React, Next.js, Node.js, and Express, connecting responsive interfaces with MongoDB and SQL databases. I focus on thoughtful user experiences, secure APIs, and practical AI integrations.</p>
          <div className="hero-actions"><a className="cta" href="#projects">Explore my work</a><a className="hero-resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">View resume</a></div>
        </div>
        <HeroProject/>
      </div>
      <div className="hero-bottom"><span>React <i>/</i> Node.js <i>/</i> Express <i>/</i> MongoDB</span><a href="#contact">Let’s build something together</a></div>
    </section>
    <section id="projects" aria-labelledby="work-title"><div className="work-heading"><div><small>BUILT WITH INTENT</small><h2 id="work-title">Selected work<span>.</span></h2></div><p>A closer look at the products I build<br/>and the thinking behind them.</p></div><ProjectCarousel projects={carouselProjects}>
      <article className="project-card thinknotes" id="thinknotes"><WritingPreview/><div className="project-content"><div className="project-category">PERSONAL PROJECT · FULL STACK</div><h3>ThinkNotes</h3><p>A personal notebook with AI-assisted editing. I built private note management and integrated Gemini to help writers improve grammar, clarity, and tone.</p><details className="project-details"><summary>Explore the build</summary><h4>From rough draft to polished note</h4>
        <p>A writer signs in, creates a note, and picks the kind of help they want. Grammar mode preserves the original voice while correcting mistakes. Concise mode shortens the draft, and professional mode adjusts its tone.</p>
        <h4>How I built it</h4><p>The React editor calls an Express API. The API checks that the text and editing mode are valid before sending the request to Gemini. For saved notes, MongoDB queries use the signed-in user’s ID as well as the note ID, so each writer can access their own notebook.</p>
        </details><ul className="tech-tags" aria-label="ThinkNotes technologies"><li><EffectChip label="React" variant="project"/></li><li><EffectChip label="Tailwind CSS" variant="project"/></li><li><EffectChip label="Express" variant="project"/></li><li><EffectChip label="MongoDB" variant="project"/></li><li><EffectChip label="Gemini" variant="project"/></li></ul><div className="thinknotes-project-links"><a className="project-source" href="https://github.com/Pranay0714/ThinkNotes" target="_blank" rel="noopener noreferrer" aria-label="View ThinkNotes repository on GitHub (opens in a new tab)"><span>View on GitHub</span><span aria-hidden="true">&lt;/&gt;</span></a><a className="project-source" href="https://thinknotes-70dp.onrender.com/" target="_blank" rel="noopener noreferrer" aria-label="View ThinkNotes live preview (opens in a new tab)">Live preview</a></div></div></article>
      <article className="project-card influbid" id="influbid"><figure className="campaign-preview"><figcaption>Influbid <span>Workflow preview</span></figcaption><div className="campaign-window"><div className="campaign-window-top"><strong>Campaign workspace</strong><span>Company view</span></div><div className="campaign-brief"><small>THE WORKFLOW</small><h4>Good brands.<br/>The right creators.</h4><p>One place to manage the conversation.</p></div><div className="campaign-steps"><span>Publish brief</span><span>Receive bids</span><span>Compare proposals</span></div></div></figure><div className="project-content"><div className="project-category">COLLABORATIVE PROJECT · IN DEVELOPMENT</div><h3>Influbid</h3><p>A campaign platform in development for companies and influencers. My work includes role-based dashboards, campaign and bid APIs, and media uploads.</p><details className="project-details"><summary>Explore my contribution</summary><h4>From campaign brief to proposal</h4>
        <p>A company publishes a brief with its niche, target platforms, and budget range. An influencer responds with a pitch, price, deliverables, and turnaround time. The company can then compare what each creator offers.</p>
        <h4>How I contributed</h4><p>I implemented campaign and bid APIs and built responsive dashboards for the two roles. Each proposal links a creator to a specific campaign and tracks its status from pending through acceptance, rejection, or withdrawal. Cloudinary handles uploaded media.</p>
        </details><ul className="tech-tags" aria-label="Influbid technologies"><li><EffectChip label="React" variant="project"/></li><li><EffectChip label="Node.js" variant="project"/></li><li><EffectChip label="Express" variant="project"/></li><li><EffectChip label="MongoDB" variant="project"/></li><li><EffectChip label="Cloudinary" variant="project"/></li></ul><a className="project-source" href="https://github.com/Pranay0714/influbid" target="_blank" rel="noopener noreferrer" aria-label="View Influbid repository on GitHub (opens in a new tab)"><span>View on GitHub</span><span aria-hidden="true">&lt;/&gt;</span></a></div></article>{selectedProjects.map(project => <AdditionalProjects slug={project.id} key={project.id}/>)}</ProjectCarousel><a className="all-repositories" href="https://github.com/Pranay0714?tab=repositories" target="_blank" rel="noopener noreferrer">Browse all GitHub repositories</a>
    </section>
    <AboutSection/>
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="learning-heading"><div><span className="learning-eyebrow">FROM INTERFACE TO DATABASE</span><h2 id="skills-title">Technical <em>skills.</em></h2></div><p>The tools I use to turn ideas into working applications.</p></div>
      <div className="skills-grid">
        {[
          {title:'Interfaces', label:'FRONTEND', icon:PanelsTopLeft, theme:'interface', description:'Reusable components, responsive layouts, and consistent editing forms and dashboards.', tags:['JavaScript','React','Next.js','HTML','CSS','Tailwind CSS'], note:'In practice', example:'React editors and role-based dashboards.'},
          {title:'APIs & data', label:'BACKEND', icon:Database, theme:'data', description:'APIs that connect the interface to its data, with authentication and user-scoped queries.', tags:['Node.js','Express','MongoDB','SQL','JWT','Gemini','Cloudinary'], note:'Connected workflows', example:'Private notes, AI-assisted editing, and media uploads.'},
          {title:'Development tools', label:'WORKFLOW', icon:Wrench, theme:'tools', description:'Version control, API testing, and problem solving throughout the development process.', tags:['Git','GitHub','Postman','C++'], note:'Day to day', example:'Tracking changes, checking requests, and practicing algorithms.'},
        ].map(skill=><motion.article key={skill.title} className={`skill-card skill-${skill.theme}`} whileHover={{y:-5}} transition={{duration:.2}}>
          <div className="skill-card-top"><span className="skill-icon"><skill.icon size={26} aria-hidden="true"/></span><span className="skill-label">{skill.label}</span></div>
          <h3>{skill.title}</h3><p>{skill.description}</p><ul className="skill-tags" aria-label={`${skill.title} technologies`}>{skill.tags.map(tag=><li key={tag}><SkillChip name={tag}/></li>)}</ul>
          <div className="skill-example"><span>{skill.note}</span><p>{skill.example}</p></div>
        </motion.article>)}
      </div>
    </section>
    <section className="learning-section" id="learning" aria-labelledby="learning-title">
      <div className="learning-heading"><div><span className="learning-eyebrow">CURIOSITY INTO PRACTICE</span><h2 id="learning-title">Learning &amp;<br/><em>participation.</em></h2></div><p>Building my foundation through courses, coding challenges, and hands-on work.</p></div>
      <div className="learning-grid">
        <motion.article className="learning-card learning-featured" whileHover={{y:-5}} transition={{duration:.2}}>
          <div className="learning-card-top"><span className="learning-icon"><Code2 size={25} aria-hidden="true"/></span><span className="learning-kind">COURSE COMPLETED</span></div>
          <div className="learning-provider">Udemy · Dr. Angela Yu</div><h3>Full-stack web<br/>development</h3><p>A comprehensive 62-hour bootcamp in full-stack web development, with hands-on learning across frontend development, backend development, and databases.</p>
          <div className="learning-card-bottom"><span>Completed July 2026</span><a href="https://www.udemy.com/certificate/UC-61e046b5-b7cf-4981-a777-adbd9d280d8a/" target="_blank" rel="noopener noreferrer"><Award size={17} aria-hidden="true"/>View certificate</a></div>
        </motion.article>
        <motion.article className="learning-card" whileHover={{y:-5}} transition={{duration:.2}}>
          <div className="learning-card-top"><span className="learning-icon learning-icon-gold"><Trophy size={25} aria-hidden="true"/></span><span className="learning-kind">PARTICIPATION</span></div>
          <div className="learning-provider">Adobe · University Hackathon</div><h3>Putting knowledge<br/>to the test.</h3><p>Participated in the 2026 first-round online assessment, combining multiple-choice questions with coding challenges.</p>
          <ul className="learning-tags" aria-label="Assessment activities"><li><EffectChip label="Problem solving" variant="learning"/></li><li><EffectChip label="Coding" variant="learning"/></li></ul>
          <div className="learning-card-bottom"><span>2026 assessment</span><a href="https://unstop.com/certificate-preview/3d718381-78a3-44a7-ad65-3da573759b81" target="_blank" rel="noopener noreferrer"><Award size={17} aria-hidden="true"/>View participation</a></div>
        </motion.article>
        <motion.article className="learning-card" whileHover={{y:-5}} transition={{duration:.2}}>
          <div className="learning-card-top"><span className="learning-icon learning-icon-blue"><BookOpen size={25} aria-hidden="true"/></span><span className="learning-kind">COURSE COMPLETED</span></div>
          <div className="learning-provider">Sololearn · Web fundamentals</div><h3>A foundation<br/>for the web.</h3><p>Completed Introduction to HTML &amp; CSS, exploring how page structure and styling come together on the screen.</p>
          <ul className="learning-tags" aria-label="Course topics"><li><EffectChip label="HTML" variant="learning"/></li><li><EffectChip label="CSS" variant="learning"/></li><li><EffectChip label="Page structure" variant="learning"/></li></ul>
          <div className="learning-card-bottom"><span>Introduction to HTML &amp; CSS</span></div>
        </motion.article>
      </div>
    </section>
    </main><ContactSection/>
  </motion.div></MotionConfig>;
}
