import { Link } from 'react-router-dom'
import { useDocuments } from '../../hooks/useDocuments'

function Dashboard() {
  const { documents, isLoading } = useDocuments()
  const ready = documents.filter((document) => document.status === 'ready')
  const categories = ['Resume', 'Certificate', 'Internship', 'Project']
  return <div className="identity-dashboard"><section className="panel"><p className="eyebrow">DOCUMENT VAULT</p><h1>Your extracted records</h1><p className="dashboard-copy">Upload a document to store its original file, extract text, and make its metadata searchable.</p><Link className="primary-button" to="/upload">Upload document</Link></section><div className="stat-grid"><article className="stat-card"><span>Stored documents</span><strong>{isLoading ? '—' : documents.length}</strong></article><article className="stat-card"><span>Ready to search</span><strong>{isLoading ? '—' : ready.length}</strong></article><article className="stat-card"><span>Extracted skills</span><strong>{isLoading ? '—' : new Set(ready.flatMap((document) => document.skills || [])).size}</strong></article></div><section className="panel"><div className="panel-heading"><div><p className="eyebrow">EXTRACTED INFORMATION</p><h2>Processed documents</h2></div><Link to="/search">Search metadata</Link></div>{ready.length ? ready.map((document) => <article className="document-row" key={document.id}><span className="file-badge">{document.extension}</span><div><strong>{document.title}</strong><small>{document.category}{document.organization ? ` · ${document.organization}` : ''}{document.summary ? ` · ${document.summary.slice(0, 90)}` : ''}</small></div></article>) : <p className="dashboard-copy">No processed documents yet. Upload PDF, DOCX, or image files to populate the dashboard.</p>}</section><section className="panel"><p className="eyebrow">CATEGORIES</p><h2>Automatic classification</h2><div className="search-result-tags">{categories.map((category) => <span key={category}>{category}: {ready.filter((document) => document.category === category).length}</span>)}</div></section></div>
}

export default Dashboard
