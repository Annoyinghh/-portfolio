import { profile } from '../data/site.js';

export default function Nav() {
  return (
    <header className="site-header">
      <div className="wrap header-wrap">
        <a href="#top" className="brand-name">
          {profile.name}
        </a>

        <nav className="header-nav" aria-label="Main Navigation">
          <a href="#works" className="nav-link">
            Works
          </a>
          <a href="#archive" className="nav-link">
            Index
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
          {profile.contact.resumeUrl && (
            <a
              href={profile.contact.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-resume-nav"
            >
              Résumé PDF
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
