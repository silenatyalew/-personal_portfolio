import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import LogoScene from "./LogoScene.jsx";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <nav className="navbar-inner section-container">
        <a className="navbar-logo" href="#home" onClick={closeMenu}>
          <LogoScene />
          <span className="logo-mark">S</span>
          <span>
            Silenat<span className="logo-period">.</span>
          </span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <div className={`navbar-links${menuOpen ? " navbar-links-open" : ""}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="navbar-cta" onClick={closeMenu}>
            Let&apos;s Talk <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;



