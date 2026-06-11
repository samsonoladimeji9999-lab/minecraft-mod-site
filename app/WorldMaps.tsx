const maps = [
  {
    name: "Shadow Realm",
    description: "A dark and mysterious world filled with dungeons and hidden treasures.",
    seed: "8734621094",
    biome: "Dark Forest",
    emoji: "🌑",
  },
  {
    name: "Crystal Valley",
    description: "Beautiful crystal caves and glowing rivers across a vast open world.",
    seed: "2947561830",
    biome: "Crystal Caves",
    emoji: "💎",
  },
  {
    name: "Volcano Island",
    description: "Survive on a volcanic island surrounded by lava oceans.",
    seed: "5621873049",
    biome: "Volcanic",
    emoji: "🌋",
  },
];

export default function WorldMaps() {
  return (
    <section id="maps" className="px-6 py-20 bg-[#111111]">
      <h2 className="text-4xl font-bold text-center text-white mb-4">
        🗺️ World <span className="text-green-400">Mappings</span>
      </h2>
      <p className="text-center text-gray-400 mb-12">
        Explore custom worlds and map seeds
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {maps.map((map, index) => (
          <div key={index} className="bg-[#1a1a1a] border border-gray-700 rounded-xl p-6 hover:border-green-500 transition">
            <div className="text-6xl text-center mb-4">{map.emoji}</div>
            <h3 className="text-white font-bold text-xl text-center mb-2">{map.name}</h3>
            <p className="text-gray-400 text-sm text-center mb-4">{map.description}</p>
            <div className="bg-[#0f0f0f] rounded-lg p-3 text-center">
              <p className="text-green-400 text-xs font-bold">🌍 Biome: {map.biome}</p>
              <p className="text-gray-500 text-xs mt-1">🌱 Seed: {map.seed}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}