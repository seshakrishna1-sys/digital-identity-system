import UploadItem from './UploadItem'

function UploadList({ uploads, onRemove }) {
  return <section className="upload-list panel"><div className="panel-heading"><div><p className="eyebrow">STORED DOCUMENTS</p><h2>{uploads.length ? `${uploads.length} document${uploads.length === 1 ? '' : 's'} in storage` : 'No documents uploaded yet'}</h2></div>{uploads.length > 0 && <span className="queue-status">{uploads.filter((item) => item.status === 'ready').length} ready</span>}</div>{uploads.length ? <div>{uploads.map((item) => <UploadItem item={item} onRemove={onRemove} key={item.id} />)}</div> : <div className="upload-list__empty"><span>+</span><p>Upload a real document to start the extraction pipeline.</p></div>}</section>
}

export default UploadList
