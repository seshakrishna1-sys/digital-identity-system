import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import { useDocumentSearch } from '../../hooks/useDocumentSearch'
import { useDocuments } from '../../hooks/useDocuments'

const suggestions = ['Certificates', 'Internships', 'Projects', 'Resume']

function SmartSearch() {
  const { documents } = useDocuments()
  const { query, setQuery, results, isSearching, hasSearched } = useDocumentSearch(documents.filter((document) => document.status === 'ready'))
  const [openedDocument, setOpenedDocument] = useState('')
  return <div className="smart-retrieval-page"><PageHeader eyebrow="MODULE 05 · SMART RETRIEVAL" title="Ask for the evidence you need." copy="Search extracted category, organization, skills, title, or document text." /><p className="prototype-note">Prototype Preview — this is metadata-based retrieval, designed to be replaced by semantic AI search in a future release.</p><section className="search-workspace"><label className="smart-search"><span aria-hidden="true">Search</span><input value={query} onChange={(event) => { setQuery(event.target.value); setOpenedDocument('') }} placeholder="Try Certificate, React, or Internship" aria-label="Search documents using extracted metadata" autoFocus /></label><div className="search-prompts" aria-label="Search suggestions">{suggestions.map((suggestion) => <button type="button" onClick={() => { setQuery(suggestion); setOpenedDocument('') }} key={suggestion}>{suggestion}</button>)}</div>{isSearching && <div className="ai-thinking" role="status">Searching extracted metadata…</div>}{hasSearched && !isSearching && <div className="search-result-summary" aria-live="polite"><span>MATCHES</span><strong>{results.length} {results.length === 1 ? 'document' : 'documents'} found</strong></div>}{openedDocument && <p className="inline-status" role="status">Extracted text: {openedDocument}</p>}{hasSearched && !isSearching && <div className="search-results">{results.length ? results.map((doc) => <article className="panel search-result-card" key={doc.id}><span className="file-badge">{doc.extension}</span><div className="search-result-card__body"><div className="search-result-card__heading"><div><strong>{doc.title}</strong><p>{doc.category}{doc.organization ? ` · ${doc.organization}` : ''}</p></div></div><div className="search-result-tags">{(doc.skills || []).map((tag) => <span key={tag}>{tag}</span>)}</div></div><button type="button" onClick={() => setOpenedDocument(doc.text || 'No readable text was found.')} aria-label={`View extracted text for ${doc.title}`}>Text</button></article>) : <div className="empty-state"><strong>No matching records</strong><p>Try a category, skill, organization, or word from the document.</p></div>}</div>}</section></div>
}

export default SmartSearch
