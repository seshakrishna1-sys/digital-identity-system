function GraphDetails({ node, graph }) {
  const relationships = graph.edges.filter((edge) => edge.source === node.id || edge.target === node.id).map((edge) => ({ edge, other: graph.nodes.find((candidate) => candidate.id === (edge.source === node.id ? edge.target : edge.source)) }))
  return <aside className="graph-details panel"><p className="eyebrow">SELECTED EVIDENCE</p><span className={`graph-details__type graph-details__type--${node.type}`}>{node.subtitle}</span><h2>{node.label}</h2><p>{node.description}</p><div className="graph-details__connections"><small>DIRECT CONNECTIONS</small>{relationships.map(({ edge, other }) => <div key={`${edge.source}-${edge.target}`}><span>{edge.source === node.id ? '→' : '←'}</span><strong>{edge.label} {other.label}</strong></div>)}</div></aside>
}

export default GraphDetails
