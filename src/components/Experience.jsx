import { profile } from '../data/site.js';

export default function Experience() {
  return (
    <section id="about" className="about-sec">
      <div className="wrap">
        <div className="section-head">
          <div className="sec-eyebrow"># about_and_education</div>
          <h2 className="sec-title">关于我与教育背景</h2>
          <p className="sec-desc">
            脚踏实地写好每一行代码，用系统思维解决真实需求。
          </p>
        </div>

        <div className="about-bento-card">
          {/* 左侧：个人理念与概述 */}
          <div>
            <h3 style={{ fontSize: '22px', marginBottom: '16px', color: 'var(--text-main)' }}>
              {profile.name} (@{profile.handle})
            </h3>
            {profile.bio.map((paragraph, i) => (
              <p key={i} style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.75', marginBottom: '16px' }}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* 右侧：教育背景 */}
          <div>
            <div className="section-block-title">[教育经历]</div>
            <div className="edu-box-card">
              <div className="edu-name">🎓 {profile.education.school}</div>
              <div className="edu-sub">{profile.education.major}</div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>{profile.education.focus}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
