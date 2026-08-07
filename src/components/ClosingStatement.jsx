import { profile } from '../data/site.js';

export default function ClosingStatement() {
  return (
    <section id="about" className="editorial-closing-sec">
      <div className="wrap">
        <div className="closing-giant-text">{profile.handle}</div>

        <div className="closing-grid">
          <div>
            <h2 className="closing-head-h2"> Let's build reliable software systems.</h2>
            <p style={{ fontSize: '16px', opacity: 0.9, lineHeight: '1.6', marginBottom: '24px' }}>
              {profile.education.school} · {profile.education.major}
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href={`mailto:${profile.contact.email}`} className="btn-closing-contact">
                ✉ EMAIL ME: {profile.contact.email}
              </a>
              {profile.contact.resumeUrl && (
                <a
                  href={profile.contact.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-closing-contact"
                  style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid #FFF' }}
                >
                  DOWNLOAD RÉSUMÉ PDF
                </a>
              )}
            </div>
          </div>

          <div style={{ textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontSize: '14px', lineHeight: '2' }}>
            <div>GITHUB: <a href={profile.contact.github} target="_blank" rel="noreferrer" style={{ color: '#FFF', textDecoration: 'underline' }}>@{profile.handle}</a></div>
            <div>STATUS: AVAILABLE FOR FULL-STACK & AI ENG</div>
            <div>LOCATION: CHINA</div>
            <div style={{ marginTop: '24px', opacity: 0.7, fontSize: '12px' }}>
              © {new Date().getFullYear()} {profile.name}. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
