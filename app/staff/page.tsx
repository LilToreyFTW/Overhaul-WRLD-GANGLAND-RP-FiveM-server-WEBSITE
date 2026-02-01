export default function StaffPage() {
  const staff = [
    { role: 'Owner', desc: 'Server owner. Full access. OWGLRP 2026.', name: 'LilTorey' },
    { role: 'Admins', desc: 'Senior staff. Enforce rules, manage community, assist players.', name: 'TBD' },
    { role: 'Moderators', desc: 'In-game moderation, reports, basic support.', name: 'TBD' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-heading text-5xl text-owg-gold mb-4">Staff</h1>
      <p className="text-zinc-400 mb-12 max-w-2xl">
        Meet the team behind OWGLRP 2026. Staff decisions are final – appeals go through Discord.
      </p>
      <div className="space-y-6">
        {staff.map((s) => (
          <div
            key={s.role}
            className="p-6 rounded-lg bg-owg-charcoal border border-zinc-800 hover:border-owg-gold/40 transition-colors"
          >
            <div className="flex justify-between items-start flex-wrap gap-4">
              <div>
                <h3 className="text-xl font-semibold text-white">{s.role}</h3>
                <p className="text-zinc-400 mt-2">{s.desc}</p>
              </div>
              <span className="text-owg-gold font-medium">{s.name}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-12 text-zinc-500 text-sm">
        Staff applications may be open in Discord. Join <a href="https://discord.gg/gjtatSj2dt" className="text-owg-gold hover:underline">discord.gg/gjtatSj2dt</a> for updates.
      </p>
    </div>
  );
}
