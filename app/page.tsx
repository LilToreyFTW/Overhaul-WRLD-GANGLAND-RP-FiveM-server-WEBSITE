import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-owg-charcoal/80 to-owg-dark" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNEMkE3MzciIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTRWMjhIMjR2MmgxMnptMC04di0yaC0xMnYyaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="font-heading text-6xl sm:text-8xl md:text-9xl text-owg-gold tracking-wider mb-4">
            OWGLRP
          </h1>
          <p className="text-xl sm:text-2xl text-zinc-300 mb-2">Overhaul WRLD GANGLAND RP</p>
          <p className="text-owg-gold font-semibold mb-12">est. 2017 • 2026</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/join"
              className="px-8 py-4 bg-owg-gold text-owg-dark font-bold rounded hover:bg-owg-gold/90 transition-colors"
            >
              How to Join
            </Link>
            <a
              href="https://discord.gg/gjtatSj2dt"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-owg-gold text-owg-gold font-bold rounded hover:bg-owg-gold/10 transition-colors"
            >
              Join Discord
            </a>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 px-4 border-y border-zinc-800">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-heading text-4xl text-owg-gold">48</p>
            <p className="text-sm text-zinc-400 mt-1">Max Players</p>
          </div>
          <div>
            <p className="font-heading text-4xl text-owg-gold">50+</p>
            <p className="text-sm text-zinc-400 mt-1">Jobs & Activities</p>
          </div>
          <div>
            <p className="font-heading text-4xl text-owg-gold">200+</p>
            <p className="text-sm text-zinc-400 mt-1">Custom Vehicles</p>
          </div>
          <div>
            <p className="font-heading text-4xl text-owg-gold">9</p>
            <p className="text-sm text-zinc-400 mt-1">Years Running</p>
          </div>
        </div>
      </section>

      {/* Features Teaser */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl text-owg-gold mb-12 text-center">What We Offer</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg bg-owg-charcoal border border-zinc-800 hover:border-owg-gold/50 transition-colors">
              <div className="w-12 h-12 rounded bg-owg-gold/20 flex items-center justify-center mb-4">
                <span className="text-2xl">🎭</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">QBCore Framework</h3>
              <p className="text-zinc-400">Full-featured roleplay with jobs, housing, gangs, economy, and polished systems.</p>
            </div>
            <div className="p-6 rounded-lg bg-owg-charcoal border border-zinc-800 hover:border-owg-gold/50 transition-colors">
              <div className="w-12 h-12 rounded bg-owg-gold/20 flex items-center justify-center mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Whitelist & Quality</h3>
              <p className="text-zinc-400">Discord whitelist ensures a serious RP community. Starter rewards for new players.</p>
            </div>
            <div className="p-6 rounded-lg bg-owg-charcoal border border-zinc-800 hover:border-owg-gold/50 transition-colors">
              <div className="w-12 h-12 rounded bg-owg-gold/20 flex items-center justify-center mb-4">
                <span className="text-2xl">🚗</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Custom Content</h3>
              <p className="text-zinc-400">UW MegaPack, RMod cars, police fleet, and exclusive addon vehicles.</p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link href="/features" className="text-owg-gold hover:underline font-medium">
              See all features →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
