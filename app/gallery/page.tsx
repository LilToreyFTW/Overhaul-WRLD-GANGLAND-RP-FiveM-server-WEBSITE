export default function GalleryPage() {
  const placeholders = Array.from({ length: 9 }, (_, i) => ({
    id: i + 1,
    title: `Screenshot ${i + 1}`,
    desc: 'Community screenshot – add your own via Discord.',
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-heading text-5xl text-owg-gold mb-4">Gallery</h1>
      <p className="text-zinc-400 mb-12 max-w-2xl">
        Screenshots from the OWGLRP 2026 community. Submit yours in Discord.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {placeholders.map((p) => (
          <div
            key={p.id}
            className="aspect-video rounded-lg bg-owg-charcoal border border-zinc-800 flex flex-col items-center justify-center text-center p-6"
          >
            <span className="text-5xl text-zinc-600 mb-4">📸</span>
            <h3 className="font-semibold text-white">{p.title}</h3>
            <p className="text-sm text-zinc-500 mt-1">{p.desc}</p>
          </div>
        ))}
      </div>
      <p className="mt-12 text-zinc-500 text-sm text-center">
        Add screenshots by sharing them in the <a href="https://discord.gg/gjtatSj2dt" className="text-owg-gold hover:underline">Discord server</a>. 
        Staff may feature them here in future updates.
      </p>
    </div>
  );
}
