import { useEffect, useMemo, useState } from 'react'

export function useDocumentSearch(documents) {
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [settledQuery, setSettledQuery] = useState('')

  useEffect(() => {
    if (!query.trim()) { setSettledQuery(''); setIsSearching(false); return undefined }
    setIsSearching(true)
    const timer = window.setTimeout(() => { setSettledQuery(query); setIsSearching(false) }, 650)
    return () => window.clearTimeout(timer)
  }, [query])

  const results = useMemo(() => {
    const normalizedQuery = settledQuery.toLowerCase().trim()
    const aliases = { certificates: 'certificate', certifications: 'certification', internships: 'internship', projects: 'project' }
    const ignoredTerms = new Set(['show', 'all', 'my', 'the', 'latest'])
    const terms = normalizedQuery.split(/\s+/).filter((term) => !ignoredTerms.has(term)).map((term) => aliases[term] || term)
    if (!terms.length) return []
    return documents.map((document) => {
      const tags = document.tags || document.skills || []
      const searchTerms = document.searchTerms || []
      const searchableText = `${document.title} ${document.category} ${document.organization} ${document.summary || ''} ${document.text || ''} ${tags.join(' ')} ${searchTerms.join(' ')}`.toLowerCase()
      const matchedTerms = terms.filter((term) => searchableText.includes(term)).length
      const score = matchedTerms + (searchableText.includes(normalizedQuery) ? 3 : 0)
      return { ...document, score, matchedTerms }
    }).filter((document) => document.matchedTerms === terms.length).sort((a, b) => b.score - a.score)
  }, [documents, settledQuery])

  return { query, setQuery, results, isSearching, hasSearched: Boolean(settledQuery) }
}
