import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'OWGLRP 2026 | Overhaul WRLD GANGLAND RP',
  description: 'Overhaul WRLD GANGLAND RP 2026 - est. 2017 | QBCore FiveM Roleplay | Discord Whitelist | Jobs, Gangs, Housing & More',
  keywords: ['FiveM', 'GTA V', 'Roleplay', 'QBCore', 'OWGLRP', 'Gangland', 'Los Santos'],
  openGraph: {
    title: 'OWGLRP 2026 | Overhaul WRLD GANGLAND RP',
    description: 'Overhaul WRLD GANGLAND RP 2026 - est. 2017 | QBCore FiveM Roleplay',
  },
};

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/features', label: 'Features' },
  { href: '/jobs', label: 'Jobs' },
  { href: '/vehicles', label: 'Vehicles' },
  { href: '/rules', label: 'Rules' },
  { href: '/staff', label: 'Staff' },
  { href: '/join', label: 'How to Join' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-owg-dark">
        <Navbar links={navLinks} />
        <main className="flex-1">{children}</main>
        <Footer links={navLinks} />
      </body>
    </html>
  );
}
