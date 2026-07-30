import { Router } from 'express'
import fs from 'node:fs/promises'
import multer from 'multer'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import Document from '../models/Document.js'

const uploadDirectory = path.resolve('uploads')
await fs.mkdir(uploadDirectory, { recursive: true })
const acceptedMimeTypes = new Set(['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/png', 'image/jpeg'])

const storage = multer.diskStorage({
  destination: (_request, _file, callback) => callback(null, uploadDirectory),
  filename: (_request, file, callback) => callback(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`),
})
const upload = multer({ storage, limits: { fileSize: 15 * 1024 * 1024 }, fileFilter: (_request, file, callback) => callback(null, acceptedMimeTypes.has(file.mimetype)) })
const router = Router()

router.post('/', upload.single('document'), async (request, response, next) => {
  try {
    if (!request.file) return response.status(400).json({ error: 'Upload one PDF, DOCX, PNG, JPG, or JPEG file in the document field.' })
    const document = await Document.create({ originalName: request.file.originalname, storedName: request.file.filename, mimeType: request.file.mimetype, size: request.file.size, storagePath: request.file.path })
    return response.status(201).json(document)
  } catch (error) { return next(error) }
})

router.get('/', async (_request, response, next) => {
  try { return response.json(await Document.find().sort({ createdAt: -1 })) } catch (error) { return next(error) }
})

router.get('/:id', async (request, response, next) => {
  try {
    const document = await Document.findById(request.params.id)
    return document ? response.json(document) : response.status(404).json({ error: 'Document not found.' })
  } catch (error) { return next(error) }
})

router.delete('/:id', async (request, response, next) => {
  try {
    const document = await Document.findByIdAndDelete(request.params.id)
    if (!document) return response.status(404).json({ error: 'Document not found.' })
    await fs.unlink(document.storagePath).catch(() => {})
    return response.status(204).end()
  } catch (error) { return next(error) }
})

export { router as documentsRouter }
