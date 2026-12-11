'use client';
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function SkillChip({name}:{name:string}) {
  const [pulse, setPulse] = useState(0);
  const reducedMotion = useReducedMotion();
  return <motion.button type="button" className="skill-chip" onClick={()=>setPulse(value=>value+1)} whileTap={reducedMotion ? undefined : {scale:.92}} transition={{type:'spring',stiffness:480,damping:22}}>
    <span className="skill-chip-name">{name}</span>
    {pulse>0 && !reducedMotion && <motion.span key={pulse} className="skill-chip-ripple" aria-hidden="true" initial={{scale:.25,opacity:.65}} animate={{scale:2.4,opacity:0}} transition={{duration:.6,ease:'easeOut'}}/>}
  </motion.button>;
}
