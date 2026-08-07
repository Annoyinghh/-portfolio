export default function ProjectDetails({ details, themeColor }) {
  if (!details) return null;

  return (
    <div className="tech-details-collapse">
      <div className="section-subhead">System Architecture // 系统架构</div>
      <div className="tech-arch-p" style={{ color: themeColor }}>
        {details.architecture}
      </div>

      <div className="section-subhead" style={{ marginTop: '16px' }}>
        Engineering Decisions // 关键工程决策
      </div>
      <div className="tech-decision-list">
        {details.engineeringDecisions.map((item, idx) => (
          <div key={idx} className="tech-decision-item">
            <span style={{ color: themeColor, fontWeight: '700', marginRight: '8px' }}>
              0{idx + 1}.
            </span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
