import Navbar from "./Navbar";
import ModGallery from "./ModGallery";
import CustomItems from "./CustomItems";
import WorldMaps from "./WorldMaps";
import AboutSection from "./AboutSection";

export default function Home() {
  return (
    <main className="bg-[#0f0f0f] min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center min-h-screen px-6">
        <p className="text-green-400 text-sm uppercase tracking-widest mb-4">
          ⛏️ Minecraft Modding Showcase
        </p>
        <h1 className="text-6xl font-extrabold text-white leading-tight mb-6">
          Welcome to <span className="text-green-400">MC Mod Hub</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mb-8">
          Discover the best NeoForge, Fabric, Forge & Quilt mods,
          custom items, textures and world mappings — all in one place.
        </p>
        <div className="flex gap-4">
          <a href="#mods" className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded-lg transition">
            🧩 View Mods
          </a>
          <a href="#about" className="border border-green-500 hover:bg-green-500 hover:text-black text-green-400 font-bold px-6 py-3 rounded-lg transition">
            👥 About Us
          </a>
        </div>
      </section>

      <ModGallery />
      <CustomItems />
      <WorldMaps />
      <AboutSection />

    </main>
  );
}