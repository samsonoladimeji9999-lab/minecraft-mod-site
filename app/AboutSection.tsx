const team = [
  {
    name: "Big Sam",
    role: "Lead Mod Developer",
    description: "Specializes in NeoForge and Fabric mods. Creator of MC Mod Hub.",
    emoji: "👑",
  },
  {
    name: "CraftMaster",
    role: "Texture Artist",
    description: "Designs all custom items, textures and visual assets.",
    emoji: "🎨",
  },
  {
    name: "MapBuilder",
    role: "World Designer",
    description: "Creates custom world mappings and unique biome seeds.",
    emoji: "🗺️",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-20 bg-[#0f0f0f]">
      <h2 className="text-4xl font-bold text-center text-white mb-4">
        👥 About <span className="text-green-400">Our Team</span>
      </h2>
      <p className="text-center text-gray-400 mb-12">
        The people behind MC Mod Hub
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {team.map((member, index) => (
          <div key={index} className="bg-[#1a1a1a] border border-gray-700 rounded-xl p-8 text-center hover:border-green-500 transition">
            <div className="text-6xl mb-4">{member.emoji}</div>
            <h3 className="text-white font-bold text-xl mb-1">{member.name}</h3>
            <p className="text-green-400 text-sm font-semibold mb-3">{member.role}</p>
            <p className="text-gray-400 text-sm">{member.description}</p>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="mt-20 text-center border-t border-gray-800 pt-10">
        <p className="text-green-400 text-2xl font-bold mb-2">⛏️ MC Mod Hub</p>
        <p className="text-gray-500 text-sm">© 2025 MC Mod Hub. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="text-gray-400 hover:text-green-400 transition text-sm">Discord</a>
          <a href="#" className="text-gray-400 hover:text-green-400 transition text-sm">GitHub</a>
          <a href="#" className="text-gray-400 hover:text-green-400 transition text-sm">CurseForge</a>
        </div>
      </div>
    </section>
  );
}