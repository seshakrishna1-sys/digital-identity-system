const typeLabels = { certification: 'CERT', skill: 'SKILL', project: 'PROJECT', internship: 'WORK', career: 'GOAL' }

function GraphNode({ node, isSelected, isRelated, onSelect }) {
  const className = `interactive-graph__node interactive-graph__node--${node.type}${isSelected ? ' is-selected' : ''}${isRelated ? ' is-related' : ''}`
  const handleKeyDown = (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(node.id) } }
  return <g className={className} onClick={() => onSelect(node.id)} onKeyDown={handleKeyDown} role="button" tabIndex="0" aria-label={`Show connections for ${node.label}`} aria-pressed={isSelected} transform={`translate(${node.x - 77} ${node.y - 38})`}><rect width="154" height="76" rx="10" /><text className="interactive-graph__type" x="13" y="20">{typeLabels[node.type]}</text><text className="interactive-graph__label" x="13" y="43">{node.label}</text><text className="interactive-graph__subtitle" x="13" y="60">{node.subtitle}</text></g>
}

export default GraphNode
