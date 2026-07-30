import FileDropzone from '../../components/upload/FileDropzone'
import UploadList from '../../components/upload/UploadList'
import UploadMessage from '../../components/upload/UploadMessage'
import PageHeader from '../../components/ui/PageHeader'
import { useDocuments } from '../../hooks/useDocuments'

function UploadDocuments() {
  const { documents, error, clearError, addFiles, removeDocument } = useDocuments()
  return <div className="ingestion-page"><PageHeader eyebrow="MODULE 01 · AI DATA INGESTION" title="Add the evidence behind your story." copy="Original files are retained in this browser. PDF, DOCX, PNG, JPG, and JPEG files up to 15 MB are supported. Local text extraction powers this prototype." /><p className="prototype-note">Prototype Preview — files and extracted metadata remain local to this browser; no cloud upload occurs.</p>{error && <UploadMessage message={{ type: 'error', text: error }} onDismiss={clearError} />}<FileDropzone onFiles={addFiles} /><UploadList uploads={documents} onRemove={removeDocument} /></div>
}

export default UploadDocuments
