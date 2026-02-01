import Link from 'next/link';

interface NavLink {
  href: string;
  label: string;
}

export default function Footer({ links }: { links: NavLink[] }) {
  return (
    <footer className="bg-owg-charcoal border-t border-zinc-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div className="col-span-2">
            <h3 className="font-heading text-2xl text-owg-gold tracking-wider mb-2">OWGLRP 2026</h3>
            <p className="text-sm text-zinc-400">Overhaul WRLD GANGLAND RP<br />est. 2017</p>
          </div>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 hover:text-owg-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="mt-8 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500">© {new Date().getFullYear()} OWGLRP. All rights reserved.</p>
          <a
            href="https://discord.gg/gjtatSj2dt"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-owg-gold hover:underline"
          >
            discord.gg/gjtatSj2dt
          </a>
        </div>
      </div>
    </footer>
  );
}
