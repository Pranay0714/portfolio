'use client';
import { useState } from 'react';

function WritingPreview() {
  const [concise, setConcise] = useState(false);
  return <figure className="poster">
    <figcaption>ThinkNotes <span>Writing preview</span></figcaption>
    <div className="sheet"><small>FIELD NOTES</small><h3>Words, refined.</h3>
      <p aria-live="polite">{concise ? 'Let’s build a simpler way to capture ideas.' : 'I think it would be good if we could build a simpler way for people to capture their ideas.'}</p>
      <div role="group" aria-label="Compare sample drafts">{['Original', 'Concise'].map((label,i)=><button key={label} aria-pressed={concise === Boolean(i)} onClick={()=>setConcise(Boolean(i))}>{label}</button>)}</div>
    </div>
  </figure>;
}

export default function ProjectStory() {
 return <main className="story"><a href="/#projects">All projects</a><article className="project-card thinknotes" id="thinknotes"><WritingPreview/><div className="project-content"><div className="project-category">PERSONAL PROJECT · FULL STACK</div><h1>ThinkNotes</h1><p>A personal notebook with AI-assisted editing. I built private note management and integrated Gemini to help writers improve grammar, clarity, and tone.</p><section><h4>From rough draft to polished note</h4>
        <p>A writer signs in, creates a note, and picks the kind of help they want. Grammar mode preserves the original voice while correcting mistakes. Concise mode shortens the draft, and professional mode adjusts its tone.</p>
        <h4>How I built it</h4><p>The React editor calls an Express API. The API checks that the text and editing mode are valid before sending the request to Gemini. For saved notes, MongoDB queries use the signed-in user’s ID as well as the note ID, so each writer can access their own notebook.</p>
        </section><ul className="tech-tags" aria-label="ThinkNotes technologies"><li>React</li><li>Tailwind CSS</li><li>Express</li><li>MongoDB</li><li>Gemini</li></ul><a className="project-source" href="https://github.com/Pranay0714/ThinkNotes" target="_blank" rel="noopener noreferrer" aria-label="View ThinkNotes repository on GitHub (opens in a new tab)"><span>View on GitHub</span><span aria-hidden="true">&lt;/&gt;</span></a></div></article></main>;
}
