const mods = [
  {
    name: "Iron Furnaces",
    description: "Adds faster and more efficient furnaces to the game.",
    loader: "NeoForge",
    version: "1.20.1",
    color: "bg-orange-500",
  },
  {
    name: "Fabric API",
    description: "Core API library for Fabric mods.",
    loader: "Fabric",
    version: "1.20.4",
    color: "bg-blue-500",
  },
  {
    name: "Tinkers Construct",
    description: "Build custom tools and weapons from parts.",
    loader: "Forge",
    version: "1.19.2",
    color: "bg-red-500",
  },
  {
    name: "Quilt Standard",
    description: "Standard library for all Quilt based mods.",
    loader: "Quilt",
    version: "1.20.1",
    color: "bg-purple-500",
  },
];

export default function ModGallery() {
  return (
    <section id="mods" className="px-6 py-20 bg-[#111111]">
      <h2 className="text-4xl font-bold text-center text-white mb-4">
        🧩 Mod <span className="text-green-400">Showcase</span>
      </h2>
      <p className="text-center text-gray-400 mb-12">
        Browse our collection of mods across all loaders
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {mods.map((mod, index) => (
          <div key={index} className="bg-[#1a1a1a] border border-gray-700 rounded-xl p-6 hover:border-green-500 transition">
            <span className={`text-xs font-bold px-3 py-1 rounded-full text-white ${mod.color}`}>
              {mod.loader}
            </span>
            <h3 className="text-white font-bold text-xl mt-4 mb-2">{mod.name}</h3>
            <p className="text-gray-400 text-sm mb-4">{mod.description}</p>
            <p className="text-green-400 text-xs">Version: {mod.version}</p>
          </div>
        ))}
      </div>
    </section>
  );
}