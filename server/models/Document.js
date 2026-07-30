import mongoose from 'mongoose'

const documentSchema = new mongoose.Schema({
  originalName: { type: String, required: true, trim: true },
  storedName: { type: String, required: true },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  storagePath: { type: String, required: true },
  status: { type: String, enum: ['uploaded', 'processing', 'ready', 'failed'], default: 'uploaded' },
  extracted: { type: mongoose.Schema.Types.Mixed, default: null },
  processingError: { type: String, default: '' },
}, { timestamps: true })

documentSchema.set('toJSON', { transform: (_doc, value) => { value.fileUrl = `/uploads/${value.storedName}`; delete value.storedName; delete value.storagePath; return value } })

export default mongoose.model('Document', documentSchema)
