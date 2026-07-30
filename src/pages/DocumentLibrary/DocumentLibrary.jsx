import { Link } from 'react-router-dom'
import PageHeader from '../../components/ui/PageHeader'
import { useDocuments } from '../../hooks/useDocuments'

function DocumentLibrary() {
  const { documents, isLoading } = useDocuments()
  return <div className="library-page"><PageHeader eyebrow="DOCUMENT LIBRARY" title="All your evidence, in one place." copy="Browse locally stored originals and their extracted metadata. Processing status is shown for every document." action={<Link className="primary-button" to="/upload">Upload evidence</Link>} />
    {isLoading ? <div className="panel loading-state">Loading your local document library…</div> : documents.length ? <section className="library-grid">{documents.map((doc) => <Link className="library-card panel" to={`/documents/${doc.id}`} key={doc.id}><div className="library-card__top"><span className="file-badge">{doc.extension}</span><small className={`status status--${doc.status}`}>{doc.status}</small></div><h2>{doc.title || doc.name}</h2><p>{doc.category || 'Awaiting extraction'}{doc.organization ? ` · ${doc.organization}` : ''}</p><div className="search-result-tags">{(doc.skills || []).slice(0, 4).map((skill) => <span key={skill}>{skill}</span>)}</div><small>Added {new Date(doc.createdAt).toLocaleDateString()}</small></Link>)}</section> : <section className="panel empty-library"><span>01</span><h2>Your library is empty</h2><p>Upload a certificate, resume, project report, or internship letter to begin building your MemoryVerse.</p><Link className="secondary-button" to="/upload">Go to upload</Link></section>}</div>
}

export default DocumentLibrary
