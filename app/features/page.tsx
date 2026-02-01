export default function FeaturesPage() {
  const features = [
    {
      title: 'QBCore Framework',
      desc: 'Industry-standard FiveM framework with character system, inventory, jobs, and economy.',
      icon: '⚙️',
    },
    {
      title: 'Discord Whitelist',
      desc: 'Join server → Get 6-digit code → DM bot with code → Get whitelist role. No reconnect needed.',
      icon: '🔐',
    },
    {
      title: '50+ Jobs',
      desc: 'Police, EMS, Mechanic, Taxi, Bus, Garbage, Hotdog, News, Diving, Vineyard, Pawnshop, and more.',
      icon: '💼',
    },
    {
      title: '200+ Custom Vehicles',
      desc: 'UW MegaPack, RMod cars, Police Pack, Custom_Cars, UW AddonVehicles, and exclusive addons.',
      icon: '🚗',
    },
    {
      title: 'Housing & Apartments',
      desc: 'Own apartments and houses. Full interior system with stashes and garages.',
      icon: '🏠',
    },
    {
      title: 'Gangs',
      desc: 'Join or create gangs. Territory control, gang vehicles, and gang-specific content.',
      icon: '🔫',
    },
    {
      title: 'Crafting',
      desc: 'Fixed crafting locations in Groove St, Legion, Paleto, Davis. Lockpicks, repair kits, and more.',
      icon: '🛠️',
    },
    {
      title: 'Banking & Shops',
      desc: 'ATMs, banks, 24/7 shops, hardware stores, pawnshop. Daily limits and card payments.',
      icon: '🏦',
    },
    {
      title: 'Robberies',
      desc: 'Store robberies, bank robberies, house robberies, truck robberies, jewelery heists.',
      icon: '💎',
    },
    {
      title: 'Voice & Radio',
      desc: 'pma-voice proximity chat + qb-radio for immersive communication.',
      icon: '📻',
    },
    {
      title: 'FiveGuard Anti-Cheat',
      desc: 'Professional anti-cheat to keep the server fair and enjoyable.',
      icon: '🛡️',
    },
    {
      title: 'Weather & Time',
      desc: 'Dynamic weather (6-hour cycles), time sync. Clear start, noon default.',
      icon: '🌤️',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-heading text-5xl text-owg-gold mb-4">Features</h1>
      <p className="text-zinc-400 mb-12 max-w-2xl">
        OWGLRP 2026 runs a full QBCore setup with custom integrations. Here&apos;s everything the server offers.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => (
          <div
            key={f.title}
            className="p-6 rounded-lg bg-owg-charcoal border border-zinc-800 hover:border-owg-gold/40 transition-colors"
          >
            <span className="text-3xl mb-4 block">{f.icon}</span>
            <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
            <p className="text-sm text-zinc-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
