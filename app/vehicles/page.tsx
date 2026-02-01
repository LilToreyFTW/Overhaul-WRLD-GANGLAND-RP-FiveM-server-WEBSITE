export default function VehiclesPage() {
  const packs = [
    {
      name: 'UW MegaPack',
      count: '50+',
      desc: 'ZL1 2017, M5 F90, M4 F82, Taycan, Range Rover, Mustang 65, Subaru WRX STI, Murciélago, and more.',
    },
    {
      name: 'UW AddonVehicles',
      count: '20+',
      desc: 'X5 E53, M2, CLS63S, A80, 16 Challenger, 911 Turbo S, ARV10, RR AB, Rapide, Golf 7 GTI, G63 2019, BMW M5, Brabus 850, A45 AMG, RS6.',
    },
    {
      name: 'UW RMod Cars',
      count: '16',
      desc: 'RMod ZL1, RS6, F40, E63S, GTR50, GT63, Jeep, Jesko, Lambo, Camaro, Bacalar, Charger 69, MK7, Lego1, C63 AMG, Octane GT.',
    },
    {
      name: 'UW Police Pack',
      count: '35+',
      desc: 'Chargers, Tahoes, FPIU, F150, Ram, Impala, Durango, Silverado, BMW, Harley, boat, trailers. Full emergency fleet.',
    },
    {
      name: 'Custom_Cars',
      count: '40+',
      desc: 'VIP: Wraith, Wald 2018, Raptor, Aventador, LaFerrari, M Vision GT, LX 2018, LP700R, Hellcat. Patreon & Auction vehicles.',
    },
    {
      name: 'GoDzMoDz / TSM',
      count: '5',
      desc: 'C7 Corvette, Cabrera, Drag Skyline, GNX, Hellraiser.',
    },
    {
      name: 'Other Addons',
      count: '20+',
      desc: 'Taxi, 2015 Police Mustang, Defender 21, Demon Hawk, Shelby GT500 Hycade, Huracan, Velar, G63, 918 Concept, RS7, Skyline R33, STO, G63 Mafia, and more.',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-heading text-5xl text-owg-gold mb-4">Vehicles</h1>
      <p className="text-zinc-400 mb-12 max-w-2xl">
        Over 200 custom addon vehicles across multiple packs. PDMs, luxury dealers, police fleet, and exclusive rides.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {packs.map((pack) => (
          <div
            key={pack.name}
            className="p-6 rounded-lg bg-owg-charcoal border border-zinc-800 hover:border-owg-gold/40 transition-colors"
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-semibold text-white">{pack.name}</h3>
              <span className="text-owg-gold font-heading text-lg">{pack.count}</span>
            </div>
            <p className="text-sm text-zinc-400">{pack.desc}</p>
          </div>
        ))}
      </div>
      <p className="mt-12 text-zinc-500 text-sm">
        All vehicles are integrated into qb-core/shared/vehicles.lua for use in garages, shops, and PDM.
      </p>
    </div>
  );
}
