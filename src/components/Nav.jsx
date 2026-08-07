import { profile } from '../data/site.js';

export default function Nav() {
  return (
    <header className="hermes-header">
      <div className="wrap hermes-header-wrap">
        <a href="#top" className="hermes-brand">
          <div className="hermes-logo-box">SYS</div>
          <span>
            ~/ {profile.name} <span style={{ color: 'var(--text-dim)', fontSize: '13px' }}>// System Lab</span>
          </span>
          <span className="pulse-green" />
        </a>

        <nav className="hermes-nav-links" aria-label="Hermes Control Navigation">
          <a href="#works" className="hermes-nav-item">
            // PRODUCTS
          </a>
          <a href="#archive" className="hermes-nav-item">
            // INDEX
          </a>
          <a href="#about" className="hermes-nav-item">
            // TELEMETRY
          </a>
          {profile.contact.resumeUrl && (
            <a
              href={profile.contact.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-hermes-resume"
            >
              RÉSUMÉ.PDF
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
