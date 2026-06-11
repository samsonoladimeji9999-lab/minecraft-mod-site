const items = [
  { name: "Dragon Sword", type: "Weapon", rarity: "Legendary", emoji: "⚔️" },
  { name: "Void Pickaxe", type: "Tool", rarity: "Epic", emoji: "⛏️" },
  { name: "Crystal Armor", type: "Armor", rarity: "Rare", emoji: "🛡️" },
  { name: "Ender Staff", type: "Magic", rarity: "Legendary", emoji: "🪄" },
  { name: "Shadow Boots", type: "Armor", rarity: "Rare", emoji: "👢" },
  { name: "Lava Bow", type: "Weapon", rarity: "Epic", emoji: "🏹" },
];

const rarityColor: Record<string, string> = {
  Legendary: "text-yellow-400 border-yellow-400",
  Epic: "text-purple-400 border-purple-400",
  Rare: "text-blue-400 border-blue-400",
};

export default function CustomItems() {
  return (
    <section id="items" className="px-6 py-20 bg-[#0f0f0f]">
      <h2 className="text-4xl font-bold text-center text-white mb-4">
        ⚔️ Custom <span className="text-green-400">Items & Textures</span>
      </h2>
      <p className="text-center text-gray-400 mb-12">
        Unique weapons, tools, armor and magical items
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
        {items.map((item, index) => (
          <div key={index} className={`bg-[#1a1a1a] border rounded-xl p-4 text-center hover:scale-105 transition ${rarityColor[item.rarity]}`}>
            <div className="text-5xl mb-3">{item.emoji}</div>
            <h3 className="text-white font-bold text-sm mb-1">{item.name}</h3>
            <p className="text-gray-400 text-xs mb-2">{item.type}</p>
            <span className={`text-xs font-bold border px-2 py-1 rounded-full ${rarityColor[item.rarity]}`}>
              {item.rarity}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}