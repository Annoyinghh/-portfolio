export default function ArchitectureDiagram({ architecture }) {
  if (!architecture) return null;

  return (
    <div className="arch-card-box">
      <div className="arch-card-title">⚡ {architecture.title}</div>
      <div className="arch-grid-2x2">
        {architecture.nodes.map((node, idx) => (
          <div key={idx} className="arch-node-pill">
            {node.label}
          </div>
        ))}
      </div>
      <div className="arch-flow-bar">
        链路: {architecture.flow}
      </div>
    </div>
  );
}
