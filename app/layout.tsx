import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pranay Parmar | Full Stack Developer',
  description: 'Selected MERN projects by Pranay Parmar, a full stack developer and MCA student in Indore.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
