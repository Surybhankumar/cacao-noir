
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <a href="#" className="nav-logo" onClick={closeMenu}>
        CACAO <span>NOIR.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#story" onClick={closeMenu}>Our Story</a>
        <a href="#collection" onClick={closeMenu}>Collection</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>

      <a href="#collection" className="nav-cta">
        Discover Chocolate <span>↗</span>
      </a>
    </nav>
  );
}

export default Navbar;
