import { competencyMatrix } from '../data/site.js';

export default function Skills() {
  return (
    <section id="matrix" className="matrix-sec">
      <div className="wrap">
        <div className="section-head">
          <div className="sec-eyebrow"># competency_matrix</div>
          <h2 className="sec-title">4维能力矩阵 (Competency Matrix)</h2>
          <p className="sec-desc">
            拒绝泛泛而谈的技能标签墙 —— 将技术栈划分为 4 个核心研发领域，并关联实际工程案例。
          </p>
        </div>

        <div className="matrix-grid-2x2">
          {competencyMatrix.map((item) => (
            <div key={item.domain} className="matrix-card-bento">
              <h3 className="matrix-domain-title">⚙ {item.domain}</h3>
              <div style={{ marginBottom: '16px' }}>
                {item.skills.map((skill) => (
                  <span key={skill} className="skill-tag-badge">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="matrix-rel">
                关联工程案例: {item.relatedProjects.join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
