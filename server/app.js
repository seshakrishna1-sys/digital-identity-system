import cors from 'cors'
import express from 'express'
import multer from 'multer'
import path from 'node:path'
import { documentsRouter } from './routes/documents.js'

const app = express()
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())
app.use('/uploads', express.static(path.resolve('uploads')))
app.get('/api/health', (_request, response) => response.json({ status: 'ok' }))
app.use('/api/documents', documentsRouter)
app.use((error, _request, response, _next) => {
  if (error instanceof multer.MulterError) return response.status(400).json({ error: error.code === 'LIMIT_FILE_SIZE' ? 'Maximum upload size is 15 MB.' : error.message })
  if (error.name === 'CastError') return response.status(400).json({ error: 'Invalid document id.' })
  console.error(error)
  return response.status(500).json({ error: 'Internal server error.' })
})

export default app
