import { NavLink } from 'react-router-dom'

const navigation = [
  ['/', 'Dashboard', 'grid'], ['/upload', 'Upload', 'plus'], ['/library', 'Document library', 'grid'], ['/categorization', 'Categorize', 'spark'], ['/relationships', 'Relationships', 'nodes'], ['/timeline', 'Timeline', 'clock'], ['/search', 'AI search', 'search'],
]

function Sidebar() {
  return <aside className="sidebar"><NavLink className="brand" to="/"><span className="brand-mark"><i /><i /><i /></span>MemoryVerse</NavLink><nav>{navigation.map(([path, label, icon]) => <NavLink className={({ isActive }) => isActive ? 'nav-item nav-item--active' : 'nav-item'} to={path} end={path === '/'} key={path}><span className={`nav-icon nav-icon--${icon}`} aria-hidden="true" />{label}</NavLink>)}</nav><div className="sidebar-bottom"><span className="sidebar-avatar">MV</span><div><strong>Prototype workspace</strong><small>Local-only data</small></div></div></aside>
}

export default Sidebar
