import { useRef, useState } from 'react'

function FileDropzone({ onFiles }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const preventDefaults = (event) => { event.preventDefault(); event.stopPropagation() }
  const handleDrop = (event) => { preventDefaults(event); setIsDragging(false); onFiles(event.dataTransfer.files) }

  return <section className={`file-dropzone ${isDragging ? 'file-dropzone--active' : ''}`} onDragEnter={(event) => { preventDefaults(event); setIsDragging(true) }} onDragOver={preventDefaults} onDragLeave={(event) => { preventDefaults(event); setIsDragging(false) }} onDrop={handleDrop} aria-describedby="upload-file-help"><input ref={inputRef} type="file" multiple accept=".pdf,.docx,.png,.jpg,.jpeg" aria-label="Choose documents to upload" onChange={(event) => { onFiles(event.target.files); event.target.value = '' }} /><span className="file-dropzone__icon" aria-hidden="true">Upload</span><h2>Drop your documents here</h2><p>Files are stored in this browser, then text and metadata are extracted automatically.</p><button type="button" onClick={() => inputRef.current?.click()}>Browse files</button><small id="upload-file-help">PDF, DOCX, PNG, JPG or JPEG · Maximum 15 MB per file</small><span className="visually-hidden" aria-live="polite">{isDragging ? 'Drop files to add them' : ''}</span></section>
}

export default FileDropzone
