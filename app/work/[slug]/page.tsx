import { notFound } from 'next/navigation';
import AdditionalProjects, { projects } from '../../../components/AdditionalProjects';
export function generateStaticParams() { return projects.map(project => ({slug: project.id})); }
export default function ProjectPage({ params }: { params: {slug: string} }) {
 if (!projects.some(project => project.id === params.slug)) notFound();
 return <main className="story"><a href="/#projects">Back to projects</a><AdditionalProjects slug={params.slug}/></main>;
}
