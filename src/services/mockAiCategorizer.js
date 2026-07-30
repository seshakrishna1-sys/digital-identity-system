import extractions from './mockAiExtractions.json'

export const extractionExamples = extractions

export function getMockExtraction(fileName) {
  const name = fileName.toLowerCase()
  if (name.includes('resume') || name.includes('cv')) return extractions.resume
  if (name.includes('certificate') || name.includes('certification')) return extractions.certificate
  if (name.includes('intern') || name.includes('offer letter')) return extractions.internship
  if (name.includes('project') || name.includes('report')) return extractions.project
  if (name.includes('award') || name.includes('achievement')) return extractions.achievement
  return extractions.academic
}
