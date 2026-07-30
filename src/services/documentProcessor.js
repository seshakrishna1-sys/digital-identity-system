import * as mammoth from 'mammoth/mammoth.browser'
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist'
import { createWorker } from 'tesseract.js'

GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.mjs', import.meta.url).toString()

const clean = (text) => text.replace(/\s+/g, ' ').trim()
const unique = (items) => [...new Set(items.filter(Boolean))]

export async function extractText(file, onProgress) {
  const extension = file.name.split('.').pop().toLowerCase()
  if (extension === 'pdf') {
    const pdf = await getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise
    const pages = []
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const content = await (await pdf.getPage(pageNumber)).getTextContent()
      pages.push(content.items.map((item) => item.str).join(' '))
      onProgress?.(Math.round((pageNumber / pdf.numPages) * 85))
    }
    return clean(pages.join('\n'))
  }
  if (extension === 'docx') {
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() })
    onProgress?.(85)
    return clean(result.value)
  }
  if (['png', 'jpg', 'jpeg'].includes(extension)) {
    const worker = await createWorker('eng', 1, { logger: (event) => event.status === 'recognizing text' && onProgress?.(Math.round(event.progress * 85)) })
    const result = await worker.recognize(file)
    await worker.terminate()
    return clean(result.data.text)
  }
  throw new Error('This file type is not supported. Upload PDF, DOCX, PNG, JPG, or JPEG files.')
}

export function structureDocument(text, fileName) {
  const lower = `${fileName} ${text}`.toLowerCase()
  const category = /resume|curriculum vitae|\bcv\b|professional summary/.test(lower) ? 'Resume'
    : /certificate|certified|certification|credential|completed the course/.test(lower) ? 'Certificate'
      : /internship|intern|offer letter|trainee/.test(lower) ? 'Internship'
        : /project|github|repository|built |developed /.test(lower) ? 'Project' : 'Project'
  const email = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || ''
  const phone = text.match(/(?:\+?\d[\d\s().-]{8,}\d)/)?.[0] || ''
  const date = text.match(/\b(?:19|20)\d{2}\b/)?.[0] || ''
  const organization = text.match(/(?:at|from|by|with)\s+([A-Z][\w&., -]{2,60})/)?.[1]?.trim() || ''
  const skills = unique((text.match(/\b(?:JavaScript|TypeScript|React|Node(?:\.js)?|Python|Java|SQL|AWS|Azure|Docker|Kubernetes|Machine Learning|Data Analysis|HTML|CSS|Figma|Git|MongoDB)\b/gi) || []).map((skill) => skill.replace(/^node$/i, 'Node.js')))
  const lines = text.split(/\n|(?<=[.!?])\s+/).map(clean).filter((line) => line.length > 20)
  return { category, title: fileName.replace(/\.[^.]+$/, ''), email, phone, date, organization, skills, summary: lines.slice(0, 3).join(' ').slice(0, 500), text: text.slice(0, 25000) }
}
