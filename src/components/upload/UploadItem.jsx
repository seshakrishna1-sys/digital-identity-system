const formatBytes = (bytes) => `${Math.max(bytes / 1024 / 1024, 0.1).toFixed(1)} MB`

function UploadItem({ item, onRemove }) {
  const statusText = item.status === 'ready' ? `${item.category} · metadata extracted` : item.status === 'failed' ? item.error : `Extracting text ${item.progress || 0}%`
  return <article className="upload-item"><div className={`upload-item__preview upload-item__preview--${item.extension}`}><span>{item.extension.toUpperCase()}</span></div><div className="upload-item__details"><div><strong>{item.name}</strong><small>{formatBytes(item.size)} · {statusText}</small></div>{item.status === 'extracting' && <div className="upload-progress"><span style={{ width: `${item.progress}%` }} /></div>}{item.status === 'ready' && <div className="inline-extraction"><span>{item.category}</span>{(item.skills || []).slice(0, 3).map((skill) => <i key={skill}>{skill}</i>)}</div>}</div><span className={item.status === 'ready' ? 'upload-item__status upload-item__status--ready' : 'upload-item__status'}>{item.status === 'ready' ? 'Ready' : item.status === 'failed' ? 'Failed' : 'Processing'}</span><button className="remove-button" type="button" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}>×</button></article>
}

export default UploadItem
