'use client';
import { useState } from 'react';
export default function EffectChip({label,variant}:{label:string;variant:'project'|'learning'|'about'}) {
  const [hit,setHit]=useState(0);
  return <button type="button" className={`effect-chip effect-chip-${variant}`} onClick={()=>setHit(value=>value+1)}><span>{label}</span>{hit>0&&<i key={hit} className="chip-feedback" aria-hidden="true"/>}</button>;
}
