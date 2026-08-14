
import { Menu } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-900/60 border-b border-slate-800">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-cyan-400">
          🛡 Cyberfolio
        </h1>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-gray-300 hover:text-cyan-400 transition duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume Button */}
        <a
            href="/resume/Komal-Gurjar-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block bg-cyan-500 px-5 py-2 rounded-lg font-semibold text-slate-950 hover:bg-cyan-400 transition"
          >
             Resume
        </a>

        {/* Mobile Menu */}
        <button className="md:hidden text-white">
          <Menu size={28} />
        </button>

      </nav>
    </header>
  );
}

export default Navbar;