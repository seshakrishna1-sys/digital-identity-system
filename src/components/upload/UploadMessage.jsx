function UploadMessage({ message, onDismiss }) {
  if (!message) return null
  return <div className={`upload-message upload-message--${message.type}`} role="status">{message.type === 'success' ? '✓' : '!'} <span>{message.text}</span>{onDismiss && <button type="button" onClick={onDismiss}>Dismiss</button>}</div>
}

export default UploadMessage
