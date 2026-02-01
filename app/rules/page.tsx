export default function RulesPage() {
  const rules = [
    { num: 1, title: 'No RDM / VDM', desc: 'Random Deathmatch and Vehicle Deathmatch are not allowed. You must have valid RP reason before killing or running someone over.' },
    { num: 2, title: 'No NVL', desc: 'New Life Rule – if you die, you forget what happened before. No revenge or remembering previous encounters.' },
    { num: 3, title: 'Fear RP', desc: 'If you are held at gunpoint or outnumbered, comply. Do not act like you have nothing to lose.' },
    { num: 4, title: 'Value Your Life (VYL)', desc: 'Act like your character values their life. No unnecessary risks or reckless behavior.' },
    { num: 5, title: 'No Meta-Gaming', desc: 'Do not use out-of-character information in-character. No Discord/stream info in RP.' },
    { num: 6, title: 'No Power-Gaming', desc: 'You cannot force actions on others (e.g. /me shoots you). Let others react.' },
    { num: 7, title: 'Stay In Character', desc: 'Keep RP immersion. Use /ooc or appropriate channels for out-of-character chat.' },
    { num: 8, title: 'Respect Staff', desc: 'Staff decisions are final. Appeal through proper channels, not in-game.' },
    { num: 9, title: 'No Exploits / Cheats', desc: 'Using exploits, cheats, or glitches will result in a permanent ban.' },
    { num: 10, title: 'Quality RP', desc: 'We expect serious, quality roleplay. Troll RP and low-effort interactions are not tolerated.' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-heading text-5xl text-owg-gold mb-4">Rules</h1>
      <p className="text-zinc-400 mb-12 max-w-2xl">
        These rules ensure a fair and enjoyable experience for everyone. Violations may result in warnings, kicks, or bans.
      </p>
      <div className="space-y-6">
        {rules.map((r) => (
          <div
            key={r.num}
            className="flex gap-4 p-6 rounded-lg bg-owg-charcoal border border-zinc-800"
          >
            <span className="flex-shrink-0 w-10 h-10 rounded-full bg-owg-gold/20 text-owg-gold font-bold flex items-center justify-center">
              {r.num}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">{r.title}</h3>
              <p className="text-zinc-400 mt-1">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-12 text-zinc-500 text-sm">
        Full rules may be posted in Discord. Join <a href="https://discord.gg/gjtatSj2dt" className="text-owg-gold hover:underline">discord.gg/gjtatSj2dt</a> for the complete list.
      </p>
    </div>
  );
}
