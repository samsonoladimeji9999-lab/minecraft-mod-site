export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black border-b border-green-500 px-6 py-4 flex items-center justify-between">
      <h1 className="text-green-400 text-xl font-bold tracking-widest uppercase">
        ⛏️ MC Mod Hub
      </h1>
      <ul className="flex gap-6 text-sm text-gray-300">
        <li><a href="#mods" className="hover:text-green-400 transition">Mods</a></li>
        <li><a href="#items" className="hover:text-green-400 transition">Items</a></li>
        <li><a href="#maps" className="hover:text-green-400 transition">Maps</a></li>
        <li><a href="#about" className="hover:text-green-400 transition">About</a></li>
      </ul>
    </nav>
  );
}