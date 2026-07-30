import { useCallback, useEffect, useState } from 'react'
import { deleteDocument, listDocuments, saveDocument } from '../services/documentStore'
import { extractText, structureDocument } from '../services/documentProcessor'

const allowed = ['pdf', 'docx', 'png', 'jpg', 'jpeg']
const extension = (name) => name.split('.').pop().toLowerCase()

export function useDocuments() {
  const [documents, setDocuments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const refresh = useCallback(async () => { setIsLoading(true); try { setDocuments((await listDocuments()).sort((a, b) => b.createdAt - a.createdAt)) } catch { setError('Browser storage is unavailable.'); } finally { setIsLoading(false) } }, [])
  useEffect(() => { refresh() }, [refresh])
  const addFiles = async (fileList) => {
    const files = Array.from(fileList)
    const invalid = files.filter((file) => !allowed.includes(extension(file.name)) || file.size > 15 * 1024 * 1024)
    if (invalid.length) setError('Only PDF, DOCX, PNG, JPG, and JPEG files up to 15 MB can be processed.')
    for (const file of files.filter((item) => !invalid.includes(item))) {
      const id = crypto.randomUUID()
      const base = { id, name: file.name, extension: extension(file.name), size: file.size, createdAt: Date.now(), status: 'extracting', progress: 5, file }
      setDocuments((current) => [base, ...current])
      try {
        const text = await extractText(file, (progress) => setDocuments((current) => current.map((doc) => doc.id === id ? { ...doc, progress } : doc)))
        const metadata = structureDocument(text, file.name)
        const complete = { ...base, ...metadata, status: 'ready', progress: 100 }
        await saveDocument(complete)
        setDocuments((current) => current.map((doc) => doc.id === id ? complete : doc))
      } catch (cause) { setDocuments((current) => current.map((doc) => doc.id === id ? { ...doc, status: 'failed', error: cause.message } : doc)) }
    }
  }
  const removeDocument = async (id) => { await deleteDocument(id); setDocuments((current) => current.filter((document) => document.id !== id)) }
  return { documents, isLoading, error, clearError: () => setError(''), addFiles, removeDocument }
}
