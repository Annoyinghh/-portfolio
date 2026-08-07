import { profile } from '../data/site.js';

export default function EditorialNav() {
  return (
    <header className="editorial-nav">
      <div className="wrap nav-grid">
        <div className="nav-left">
          <a href="#works" className="nav-btn-link">
            WORK
          </a>
        </div>

        <div className="nav-center">
          <a href="#top">{profile.name}</a>
        </div>

        <div className="nav-right">
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noreferrer"
            className="nav-btn-link"
          >
            GITHUB ↗
          </a>
          {profile.contact.resumeUrl && (
            <a
              href={profile.contact.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-btn-link"
              style={{ color: 'var(--c-blue)', fontWeight: '700' }}
            >
              RÉSUMÉ
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
