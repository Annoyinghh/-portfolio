import { featuredProjects } from '../data/site.js';

export default function SignalTrace() {
  const handleNodeClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="wrap signal-sec">
      <div className="signal-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--cyan-primary)' }}>SYS_SIGNAL_TRACE</span>
            <span>:: 核心项目轨迹链</span>
          </div>
          <span className="chip-tag" style={{ color: 'var(--cyan-primary)', borderColor: 'var(--cyan-primary)' }}>
            {featuredProjects.length} Nodes Active
          </span>
        </div>

        <div className="signal-grid">
          {featuredProjects.map((p, idx) => (
            <div
              key={p.id}
              className="signal-node-box"
              onClick={() => handleNodeClick(p.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleNodeClick(p.id)}
            >
              <div className="node-number">NODE_0{idx + 1} // {p.stack[0]}</div>
              <div className="node-title">{p.name}</div>
              <div className="node-sub">{p.tagline}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
