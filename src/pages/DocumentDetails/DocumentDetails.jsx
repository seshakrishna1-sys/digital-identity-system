import { Link, useParams } from 'react-router-dom'
import PageHeader from '../../components/ui/PageHeader'
import { useDocuments } from '../../hooks/useDocuments'

function DocumentDetails() {
  const { id } = useParams()
  const { documents, isLoading } = useDocuments()
  const doc = documents.find((item) => item.id === id)
  if (isLoading) return <div className="panel loading-state">Loading document…</div>
  if (!doc) return <div className="panel empty-library"><h2>Document not found</h2><p>It may have been removed from this browser.</p><Link className="secondary-button" to="/library">Back to library</Link></div>
  return <div className="details-page"><PageHeader eyebrow="DOCUMENT DETAILS" title={doc.title || doc.name} copy="Original file metadata and local extraction results." action={<Link className="secondary-button" to="/library">Back to library</Link>} /><p className="prototype-note">Prototype Preview — extracted fields below are generated locally with rules, not an AI model.</p><section className="details-grid"><article className="panel"><p className="eyebrow">ORIGINAL EVIDENCE</p><h2>{doc.name}</h2><dl className="metadata-list"><div><dt>File type</dt><dd>{doc.extension?.toUpperCase()}</dd></div><div><dt>File size</dt><dd>{Math.max(1, Math.round(doc.size / 1024))} KB</dd></div><div><dt>Added</dt><dd>{new Date(doc.createdAt).toLocaleString()}</dd></div><div><dt>Status</dt><dd>{doc.status}</dd></div></dl></article><article className="panel"><p className="eyebrow">LOCAL EXTRACTION</p><h2>{doc.category || 'No category yet'}</h2><dl className="metadata-list"><div><dt>Organization</dt><dd>{doc.organization || 'Not detected'}</dd></div><div><dt>Detected date</dt><dd>{doc.date || 'Not detected'}</dd></div><div><dt>Contact email</dt><dd>{doc.email || 'Not detected'}</dd></div></dl><div className="search-result-tags">{(doc.skills || []).length ? doc.skills.map((skill) => <span key={skill}>{skill}</span>) : <span>No skills detected</span>}</div></article></section><section className="panel"><p className="eyebrow">EXTRACTED TEXT</p><p className="document-text">{doc.text || doc.error || 'Text has not been extracted from this document.'}</p></section></div>
}

export default DocumentDetails
