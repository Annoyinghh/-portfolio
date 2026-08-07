import { contact, profile } from '../data/site.js';

export default function Contact() {
  return (
    <section id="contact" className="contact-sec">
      <div className="wrap">
        <div className="contact-row">
          <div>
            <h2 style={{ fontSize: '26px', color: 'var(--text-main)', marginBottom: '8px' }}>
              联系与交流
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
              {profile.status} · 欢迎通过邮件或 GitHub 与我取得联系
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a href={`mailto:${contact.email}`} className="btn-primary-hero" style={{ fontSize: '13px', padding: '10px 20px' }}>
              ✉ {contact.email}
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="btn-secondary-hero" style={{ fontSize: '13px', padding: '10px 20px' }}>
              GitHub @{profile.handle}
            </a>
            {contact.resumeUrl && (
              <a href={contact.resumeUrl} target="_blank" rel="noreferrer" className="btn-secondary-hero" style={{ fontSize: '13px', padding: '10px 20px' }}>
                📄 下载简历 PDF
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
