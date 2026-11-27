function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="availability">
        <span className="availability-dot"></span>
        Available for Opportunities
      </a>

      <nav className="nav-links">
        <a href="#selected-work">Work <span>[03]</span></a>
        <a href="#services">Skills <span>[03]</span></a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="nav-cta">
        Let's Talk
        <span className="arrow-icon">↗</span>
      </a>
    </header>
  );
}

export default Navbar;