
import { Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-900/60 border-b border-slate-800">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h1 className="text-2xl font-bold text-cyan-400">
          🛡 Cyberfolio
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Home
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            About
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Skills
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Projects
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Contact
          </li>

        </ul>

        <button className="hidden md:block bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-400 transition">
          Resume
        </button>

        <button className="md:hidden">
          <Menu />
        </button>

      </nav>
    </header>
  );
}

export default Navbar;