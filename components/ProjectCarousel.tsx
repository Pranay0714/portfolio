'use client';

import { Children, ReactNode, useEffect, useState } from 'react';
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion';

type CarouselProject = { id: string; name: string };


export default function ProjectCarousel({ children, projects }: { children: ReactNode; projects: CarouselProject[] }) {
  const slides = Children.toArray(children);
  const [[index, direction], setSlide] = useState([0, 1]);
  const controls = useDragControls();
  const reduced = useReducedMotion();
  const go = (next: number) => setSlide([((next % slides.length) + slides.length) % slides.length, next > index ? 1 : -1]);

  useEffect(() => {
    const followHash = () => {
      const next = projects.findIndex(project => project.id === window.location.hash.slice(1));
      if (next >= 0) setSlide(current => [next, next >= current[0] ? 1 : -1]);
    };
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, [projects]);

  return <div className="project-carousel" role="region" aria-roledescription="carousel" aria-label="Selected projects">
    <div className="carousel-toolbar"><p>Swipe to explore each build</p><span aria-live="polite" aria-atomic="true">{index + 1} / {slides.length} · {projects[index].name}</span></div>
    <div className="carousel-viewport" tabIndex={0} aria-label="Project cards. Use left and right arrow keys to browse." onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); go(index + (event.key === 'ArrowRight' ? 1 : -1)); }
    }}>
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.div key={index} custom={direction} className="carousel-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}: ${projects[index].name}`}
          variants={{enter:(d:number)=>({x:reduced ? 0 : d*160,opacity:0,rotate:reduced ? 0 : d*2}), center:{x:0,opacity:1,rotate:0},exit:(d:number)=>({x:reduced ? 0 : -d*160,opacity:0,rotate:reduced ? 0 : -d*2})}}
          initial="enter" animate="center" exit="exit" transition={{duration:reduced ? 0 : .3,ease:[.22,1,.36,1]}}
          drag="x" dragControls={controls} dragListener={false} dragConstraints={{left:0,right:0}} dragElastic={.18}
          onPointerDown={event => { if (!(event.target as HTMLElement).closest('a,button,summary,details,input,textarea,select')) controls.start(event); }}
          onDragEnd={(_,info)=> { if (Math.abs(info.offset.x)>55 || (Math.abs(info.offset.x)>15 && Math.abs(info.velocity.x)>450)) go(index+(info.offset.x<0 ? 1 : -1)); }}>
          {slides[index]}
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="carousel-controls"><button type="button" onClick={()=>go(index-1)} aria-label="Previous project">Previous</button><div className="carousel-dots" role="group" aria-label="Choose project">{projects.map(({ id, name },i)=><button type="button" key={id} aria-label={`Show ${name}`} aria-pressed={i===index} onClick={()=>go(i)}><span/></button>)}</div><button type="button" onClick={()=>go(index+1)} aria-label="Next project">Next</button></div>
  </div>;
}
