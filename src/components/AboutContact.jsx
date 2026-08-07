import { profile, coreOverview } from '../data/site.js';

export default function AboutContact() {
  return (
    <section id="about" className="about-contact-sec">
      <div className="wrap">
        {/* 个人理念 */}
        <div className="philosophy-banner">
          <p className="philosophy-p">"{profile.philosophy}"</p>
        </div>

        {/* 一句能力概览 */}
        <div className="overview-banner">
          <div className="overview-title">Capabilities Overview // 能力概览</div>
          <div className="overview-text">{coreOverview}</div>
        </div>

        {/* 最终联系与关于区域 */}
        <div className="final-footer-grid">
          <div>
            <h2 className="contact-head-h2"> Let's build reliable systems together.</h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', marginBottom: '32px' }}>
              {profile.education.school} · {profile.education.major}{profile.education.period ? ` (${profile.education.period})` : ''}
            </p>
            <div className="contact-action-row">
              <a href={`mailto:${profile.contact.email}`} className="btn-contact-main">
                ✉ {profile.contact.email}
              </a>
              {profile.contact.resumeUrl && (
                <a
                  href={profile.contact.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-contact-sub"
                >
                  📄 下载简历 PDF
                </a>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}
            >
              GitHub @{profile.handle} ↗
            </a>
          </div>
        </div>

        <div className="footer-copy">
          © {new Date().getFullYear()} {profile.name} ({profile.handle}). All rights reserved.
        </div>
      </div>
    </section>
  );
}
