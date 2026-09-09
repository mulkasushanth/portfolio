import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Mulka Sushanth — Engineering meets imagination', description: 'Chemical engineering, sustainable systems, and thoughtful design. Explore the work of Mulka Sushanth, NIT Warangal.' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
