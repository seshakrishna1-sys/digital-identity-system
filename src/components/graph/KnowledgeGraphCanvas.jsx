import GraphNode from './GraphNode'

function KnowledgeGraphCanvas({ graph, selectedId, onSelect }) {
  const relatedIds = new Set(graph.edges.filter((edge) => edge.source === selectedId || edge.target === selectedId).flatMap((edge) => [edge.source, edge.target]))
  const byId = Object.fromEntries(graph.nodes.map((node) => [node.id, node]))

  return <div className="interactive-graph"><svg viewBox="0 0 1000 430" role="img" aria-label="Interactive knowledge graph showing connected student evidence"><defs><marker id="graph-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" /></marker></defs>{graph.edges.map((edge) => { const source = byId[edge.source]; const target = byId[edge.target]; const active = edge.source === selectedId || edge.target === selectedId; return <g className={active ? 'interactive-graph__edge is-active' : 'interactive-graph__edge'} key={`${edge.source}-${edge.target}`}><line x1={source.x + 77} y1={source.y} x2={target.x - 77} y2={target.y} markerEnd="url(#graph-arrow)" /><text x={(source.x + target.x) / 2} y={(source.y + target.y) / 2 - 11}>{edge.label}</text></g> })}{graph.nodes.map((node) => <GraphNode node={node} isSelected={node.id === selectedId} isRelated={relatedIds.has(node.id)} onSelect={onSelect} key={node.id} />)}</svg><p>Click any node to trace the evidence that supports it.</p></div>
}

export default KnowledgeGraphCanvas
