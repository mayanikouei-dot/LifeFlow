function Navbar() {
  return (
    <nav className="nav">
      <div className="brand">
        <span className="logo">✦</span>
        <span>LifeFlow</span>
      </div>

      <div className="nav-links">
        <a>Features</a>
        <a>Pricing</a>
        <a>Security</a>
      </div>

      <button className="nav-btn">Join Waitlist</button>
    </nav>
  );
}

export default Navbar;