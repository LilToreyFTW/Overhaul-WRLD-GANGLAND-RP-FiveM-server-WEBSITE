export default function JobsPage() {
  const jobs = [
    { name: 'Police', desc: 'LSPD. Patrol, arrest, pursuits, evidence. Full police job.', category: 'Emergency' },
    { name: 'Ambulance', desc: 'EMS. Respond to injuries, revive, hospital. Full EMS job.', category: 'Emergency' },
    { name: 'Mechanic', desc: 'Repair vehicles, custom mods, tow vehicles.', category: 'Services' },
    { name: 'Taxi', desc: 'Drive players around for cash.', category: 'Services' },
    { name: 'Bus Driver', desc: 'Public transport routes.', category: 'Services' },
    { name: 'Garbage', desc: 'Collect garbage, earn wages.', category: 'Services' },
    { name: 'Hotdog Vendor', desc: 'Sell hotdogs to players.', category: 'Services' },
    { name: 'News Reporter', desc: 'Cover events, broadcast news.', category: 'Media' },
    { name: 'Diving', desc: 'Dive for treasure and salvage.', category: 'Outdoor' },
    { name: 'Vineyard', desc: 'Harvest grapes, make wine.', category: 'Outdoor' },
    { name: 'Pawnshop', desc: 'Buy and sell items.', category: 'Business' },
    { name: 'Recycle', desc: 'Recycle materials for cash.', category: 'Business' },
    { name: 'Scrapyard', desc: 'Scrap vehicles and parts.', category: 'Business' },
    { name: 'Tow Truck', desc: 'Tow vehicles, impound.', category: 'Services' },
    { name: 'Prison', desc: 'Jail system. Prison jobs for inmates.', category: 'Emergency' },
    { name: 'Bank Robbery', desc: 'Multi-stage heists.', category: 'Crime' },
    { name: 'Store Robbery', desc: 'Hold up 24/7s and shops.', category: 'Crime' },
    { name: 'House Robbery', desc: 'Break into homes.', category: 'Crime' },
    { name: 'Truck Robbery', desc: 'Highway heists.', category: 'Crime' },
    { name: 'Jewelery', desc: 'Vangelico heist.', category: 'Crime' },
  ];

  const categories = Array.from(new Set(jobs.map((j) => j.category)));

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-heading text-5xl text-owg-gold mb-4">Jobs</h1>
      <p className="text-zinc-400 mb-12 max-w-2xl">
        Legal jobs, illegal activities, and everything in between. Find your path in Los Santos.
      </p>
      <div className="space-y-10">
        {categories.map((cat) => (
          <div key={cat}>
            <h2 className="font-heading text-2xl text-white mb-4 border-b border-zinc-700 pb-2">{cat}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {jobs
                .filter((j) => j.category === cat)
                .map((j) => (
                  <div
                    key={j.name}
                    className="p-4 rounded-lg bg-owg-charcoal border border-zinc-800"
                  >
                    <h3 className="font-semibold text-white">{j.name}</h3>
                    <p className="text-sm text-zinc-400 mt-1">{j.desc}</p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
