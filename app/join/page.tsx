import Link from 'next/link';

export default function JoinPage() {
  const steps = [
    { num: 1, title: 'Join Discord', desc: 'Join the OWGLRP Discord server using the invite link below.' },
    { num: 2, title: 'Connect to FiveM', desc: 'Add the server to your FiveM favorites and connect. (Connect to server first to get your whitelist code.)' },
    { num: 3, title: 'Get Your Code', desc: 'When you connect, a popup will show a 6-digit code. The Discord bot will also DM you asking for it.' },
    { num: 4, title: 'DM the Bot', desc: 'Reply to the OWGLRP bot in DMs with your 6-digit code. Make sure DMs are open and Message Content Intent is enabled for the bot.' },
    { num: 5, title: 'Get Whitelisted', desc: 'The bot will add the whitelist role to your Discord. You will be let into the server immediately – no reconnect needed.' },
    { num: 6, title: 'Starter Rewards', desc: 'First-time whitelisted players get $4,000,000 starter cash and can pick 3 free cars from a Discord menu. Cars are saved to your garage.' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-heading text-5xl text-owg-gold mb-4">How to Join</h1>
      <p className="text-zinc-400 mb-12 max-w-2xl">
        OWGLRP 2026 is whitelisted. Follow these steps to get in.
      </p>
      <div className="space-y-6 mb-12">
        {steps.map((s) => (
          <div
            key={s.num}
            className="flex gap-4 p-6 rounded-lg bg-owg-charcoal border border-zinc-800"
          >
            <span className="flex-shrink-0 w-12 h-12 rounded-full bg-owg-gold text-owg-dark font-bold flex items-center justify-center font-heading text-xl">
              {s.num}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              <p className="text-zinc-400 mt-1">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-8 rounded-lg bg-owg-charcoal border-2 border-owg-gold text-center">
        <h3 className="font-heading text-2xl text-owg-gold mb-2">Ready?</h3>
        <p className="text-zinc-400 mb-6">Join our Discord and connect to the server.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://discord.gg/gjtatSj2dt"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-[#5865F2] text-white font-bold rounded hover:bg-[#4752C4] transition-colors"
          >
            Join Discord
          </a>
          <Link
            href="/contact"
            className="px-8 py-4 border-2 border-owg-gold text-owg-gold font-bold rounded hover:bg-owg-gold/10 transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
