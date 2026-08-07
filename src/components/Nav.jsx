const links = [
  { href: '#projects', label: 'projects' },
  { href: '#skills', label: 'skills' },
  { href: '#experience', label: 'experience' },
  { href: '#contact', label: 'contact' },
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-logo" aria-label="Back to top">
          <span className="prompt">~/</span>annoyinghh
        </a>
        <nav className="nav-links" aria-label="Sections">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-status">
          <span className="dot" aria-hidden="true" />
          <span>available for work</span>
        </div>
      </div>
    </header>
  );
}
