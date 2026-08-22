export function SiteNav() {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="site-mark" href="#about" aria-label="Arav Rawat, home">
          AR
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#activities">Activities</a>
          <a href="#more">More</a>
        </div>
      </nav>
    </header>
  );
}
