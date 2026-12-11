import EffectChip from './EffectChip';
import type { ReactNode } from 'react';

type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  detailTitle: string;
  detail: string;
  tags: string[];
  repo: string;
  preview: { url: string; image: string; alt: string } |
    { headline: ReactNode; eyebrow: string; features: string[] };
};

export const projects: Project[] = [
  {
    id: 'bookhaven', name: 'BookHaven', category: 'FULL STACK · BOOKSTORE MANAGEMENT',
    description: 'A MERN bookstore management app with sign-in, book catalog management, stock quantities, INR pricing, and an AI assistant for inventory queries and book recommendations.',
    detailTitle: 'Inside the application',
    detail: 'The React interface offers table and card views alongside create, edit, detail, and delete screens. An Express API connects to MongoDB, with JWT authentication and manager-protected AI routes. The assistant uses catalog context with Gemini and can source book metadata from Open Library for bulk additions.',
    tags: ['React', 'Express', 'MongoDB', 'JWT', 'Gemini'], repo: 'BookHaven',
    preview: { headline: <>A home for<br/>every book.</>, eyebrow: 'CATALOG · INVENTORY · AI', features: ['Book catalog', 'Stock management', 'AI assistant'] },
  },
  {
    id: 'wordglow', name: 'WordGlow', category: 'AI APPLICATION · WRITING TOOLS',
    description: 'A lightweight writing assistant that uses Gemini to correct grammar and spelling while keeping the original text available alongside the enhanced result.',
    detailTitle: 'From input to improved text',
    detail: 'An Express route receives the draft, checks for empty text, and sends a correction prompt to Gemini. EJS renders the original and corrected text on the page, including feedback when a request fails. A separate contact form uses Nodemailer for email delivery.',
    tags: ['Node.js', 'Express', 'EJS', 'Bootstrap', 'Gemini'], repo: 'wordglow',
    preview: { url: 'https://wordglow.onrender.com/', image: '/images/wordglow-live.jpg', alt: 'WordGlow writing assistant with a text input and grammar correction controls' },
  },
  {
    id: 'blog-app', name: 'Blog App', category: 'COURSE CAPSTONE · SERVER-RENDERED WEB',
    description: 'A blogging course capstone built with Node.js, Express, and EJS. It includes home, blog, and contact pages, plus a form for creating posts with a title, author, description, and body.',
    detailTitle: 'What the current version does',
    detail: 'Express handles page routes and post submissions, while EJS templates render the pages and reusable header and footer. Created posts are stored in an in-memory array, so they reset when the server restarts. The current source has inconsistent arrays in its edit and delete routes; those flows need further work.',
    tags: ['Node.js', 'Express', 'EJS', 'JavaScript', 'CSS'], repo: 'Blog-App',
    preview: { headline: <>Stories worth<br/>putting into words.</>, eyebrow: 'DRAFT · CREATE · SHARE', features: ['Post creation', 'EJS templates', 'In-memory storage'] },
  },
  {
    id: 'coldvault', name: 'ColdVault', category: 'FULL STACK · COLD STORAGE MANAGEMENT',
    description: 'A web app for managing cold storage operations, including inventory and customer records.',
    detailTitle: 'Explore a sample workspace',
    detail: 'The live app lets you create a practice account with its own workspace seeded with sample records.',
    tags: ['JavaScript', 'Supabase'], repo: 'ColdVault',
    preview: { url: 'https://coldvault-z5e1.onrender.com/', image: '/images/coldvault-live.jpg', alt: 'ColdVault cold storage management application home screen' },
  },
];

export default function AdditionalProjects({slug}: {slug?: string}) {
  return <>{projects.filter(project => !slug || project.id === slug).map(project => <article className={`project-card extra-project ${project.id}`} id={project.id} key={project.id}>
    {'url' in project.preview ? <figure className="project-live-preview">
      <a href={project.preview.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live application (opens in a new tab)`}>
        <img src={project.preview.image} width={1280} height={900} alt={project.preview.alt} loading="lazy"/>
      </a>
    </figure> : <figure className="project-concept">
      <figcaption>{project.name}<span>Concept preview</span></figcaption>
      <div className="concept-canvas"><small>{project.preview.eyebrow}</small><h4>{project.preview.headline}</h4><div className="concept-features">{project.preview.features.map(feature => <span key={feature}>{feature}</span>)}</div></div>
    </figure>}
    <div className="project-content"><div className="project-category">{project.category}</div><h3>{project.name}</h3><p>{project.description}</p>
      <details className="project-details"><summary>Explore the build</summary><h4>{project.detailTitle}</h4><p>{project.detail}</p></details>
      <ul className="tech-tags" aria-label={`${project.name} technologies`}>{project.tags.map(tag => <li key={tag}><EffectChip label={tag} variant="project"/></li>)}</ul>
      <div className="thinknotes-project-links">
        <a className="project-source" href={`https://github.com/Pranay0714/${project.repo}`} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} repository on GitHub (opens in a new tab)`}><span>View on GitHub</span><span aria-hidden="true">&lt;/&gt;</span></a>
        {'url' in project.preview && <a className="project-source" href={project.preview.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} live preview (opens in a new tab)`}>Live preview</a>}
      </div>
    </div>
  </article>)}</>;
}
