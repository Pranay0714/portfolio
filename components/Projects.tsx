'use client';

import React, { useCallback, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  tags: string[];
  preview: 'crm' | 'shop' | 'iot' | 'analytics' | 'collaboration';
};

const projects: Project[] = [
  {
    title: 'AI-Powered CRM Platform',
    description: 'A scalable CRM system leveraging AI for lead scoring and sentiment analysis.',
    tags: ['React', 'Next.js', 'Node.js', 'AWS', 'TensorFlow'],
    preview: 'crm',
  },
  {
    title: 'Cloud-Native E-Commerce',
    description: 'A highly performant, serverless e-commerce solution with microservices architecture.',
    tags: ['Next.js', 'GraphQL', 'Node.js', 'AWS', 'PostgreSQL'],
    preview: 'shop',
  },
  {
    title: 'IoT Smart Home Dashboard',
    description: 'A real-time connected home dashboard for monitoring and controlling smart devices.',
    tags: ['React', 'MQTT', 'Node.js', 'AWS'],
    preview: 'iot',
  },
  {
    title: 'Product Analytics Suite',
    description: 'Clear, actionable product insights through live event tracking and visual reports.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'D3.js'],
    preview: 'analytics',
  },
  {
    title: 'Real-Time Collaboration',
    description: 'A focused workspace for teams to share ideas and move projects forward together.',
    tags: ['React', 'WebSockets', 'Node.js', 'Redis'],
    preview: 'collaboration',
  },
];

function DashboardPreview({ type }: { type: Project['preview'] }) {
  const commerce = type === 'shop';
  const iot = type === 'iot';
  const analytics = type === 'analytics';
  const collaboration = type === 'collaboration';

  return (
    <div className={`project-preview-screen project-preview-${type}`}>
      <aside className="project-preview-sidebar">
        <span className="project-preview-mark" />
        <span className="project-preview-nav active" />
        <span className="project-preview-nav" />
        <span className="project-preview-nav" />
        <span className="project-preview-nav" />
        <span className="project-preview-nav short" />
      </aside>
      <div className="project-preview-main">
        <div className="project-preview-toolbar">
          <span className="project-preview-search" />
          <span className="project-preview-avatar" />
        </div>
        <div className="project-preview-title">
          {commerce ? 'Checkout' : iot ? 'Home overview' : analytics ? 'Analytics' : collaboration ? 'Workspace' : 'Dashboard'}
        </div>
        {commerce ? (
          <div className="project-checkout">
            <div className="project-checkout-items">
              <span /><span /><span />
            </div>
            <div className="project-checkout-form">
              <span /><span /><span /><b />
            </div>
          </div>
        ) : iot ? (
          <div className="project-device-list">
            <div><span className="device-dot" /> Living room <b>ON</b></div>
            <div><span className="device-dot purple" /> Bedroom <b>68°</b></div>
            <div><span className="device-dot amber" /> Front door <b>LOCKED</b></div>
          </div>
        ) : collaboration ? (
          <div className="project-collab-board">
            <div><i /><i /><i /></div>
            <div><i /><i /></div>
            <div><i /><i /><i /></div>
          </div>
        ) : (
          <>
            <div className="project-preview-metrics">
              <span><i />{analytics ? 'Active users' : 'Total revenue'}<b>{analytics ? '24.8k' : '$52,232'}</b></span>
              <span><i />{analytics ? 'Conversion' : 'New leads'}<b>{analytics ? '8.42%' : '2,698'}</b></span>
              <span><i />{analytics ? 'Sessions' : 'Qualified'}<b>{analytics ? '18,420' : '537'}</b></span>
            </div>
            <div className="project-preview-chart">
              <div /><div /><div /><div /><div /><div /><div /><div /><div /><div /><div />
            </div>
          </>
        )}
        <div className="project-preview-table">
          <span /><span /><span /><span />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  isLightTheme,
}: {
  project: Project;
  index: number;
  isLightTheme: boolean;
}) {
  const ink = isLightTheme ? '#171b2d' : '#f8fafc';
  const muted = isLightTheme ? '#475569' : 'rgba(226,232,240,0.76)';
  const chipStyle: React.CSSProperties = {
    color: isLightTheme ? '#334155' : 'rgba(241,245,249,0.9)',
    background: isLightTheme ? 'rgba(255,255,255,0.58)' : 'rgba(255,255,255,0.09)',
    borderColor: isLightTheme ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.18)',
  };

  return (
    <article
      className={`project-glass-card ${isLightTheme ? 'is-light' : 'is-dark'}`}
      aria-label={`${project.title} project`}
    >
      <div className="project-card-highlight" />
      <div className="project-card-inner">
        <div className="project-image-bezel">
          <DashboardPreview type={project.preview} />
        </div>

        <div className="project-card-copy">
          <div>
            <span className="project-index" style={{ color: isLightTheme ? '#64748b' : '#93c5fd' }}>
              PROJECT 0{index + 1}
            </span>
            <h3 style={{ color: ink }}>{project.title}</h3>
            <p style={{ color: muted }}>{project.description}</p>
          </div>

          <div className="project-chip-list">
            {project.tags.map((tag) => (
              <span className="project-chip" key={tag} style={chipStyle}>{tag}</span>
            ))}
          </div>

          <div className="project-card-actions">
            <a
              className={`project-action project-action-primary ${isLightTheme ? 'is-light' : 'is-dark'}`}
              href="#contact"
            >
              Live Demo <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              className={`project-action project-action-secondary ${isLightTheme ? 'is-light' : 'is-dark'}`}
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              <Github aria-hidden="true" /> GitHub Repo
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ isLightTheme = false }: { isLightTheme?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>('[data-project-card]');
    if (!track || !card) return;

    const nextIndex = (index + projects.length) % projects.length;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 16;
    track.scrollTo({ left: nextIndex * (card.offsetWidth + gap), behavior: 'smooth' });
    setActiveIndex(nextIndex);
  }, []);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>('[data-project-card]');
    if (!track || !card) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 16;
    const index = Math.round(track.scrollLeft / (card.offsetWidth + gap));
    setActiveIndex(Math.max(0, Math.min(projects.length - 1, index)));
  }, []);

  return (
    <section
      id="projects"
      className={`projects-section ${isLightTheme ? 'is-light' : 'is-dark'}`}
      aria-labelledby="projects-heading"
    >
      <div className="projects-ambient" aria-hidden="true">
        <div className="projects-ambient-orb orb-one" />
        <div className="projects-ambient-orb orb-two" />
        <div className="projects-ambient-orb orb-three" />
        <span className="projects-droplet droplet-one" />
        <span className="projects-droplet droplet-two" />
        <span className="projects-droplet droplet-three" />
        <span className="projects-sparkle">✦</span>
      </div>

      <div className="projects-content">
        <header className="projects-heading">
          <h2 id="projects-heading">Selected Projects</h2>
          <p>Building scalable, intelligent, and human-centric digital experiences.</p>
        </header>

        <div
          ref={trackRef}
          className="projects-track"
          onScroll={handleScroll}
          aria-label="Selected project carousel"
        >
          {projects.map((project, index) => (
            <div
              className="project-slide"
              data-project-card
              key={project.title}
            >
              <ProjectCard project={project} index={index} isLightTheme={isLightTheme} />
            </div>
          ))}
        </div>

        <nav className="projects-controls" aria-label="Project carousel controls">
          <button
            className="projects-arrow"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous project"
            type="button"
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <div className="projects-dots" role="group" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                key={project.title}
                className={`projects-dot ${activeIndex === index ? 'active' : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Show project ${index + 1}: ${project.title}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                type="button"
              />
            ))}
          </div>
          <button
            className="projects-arrow"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next project"
            type="button"
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </nav>
      </div>
    </section>
  );
}
