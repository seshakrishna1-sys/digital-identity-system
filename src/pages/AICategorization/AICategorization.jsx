import CategorySummary from '../../components/categorization/CategorySummary'
import ExtractionCard from '../../components/categorization/ExtractionCard'
import PageHeader from '../../components/ui/PageHeader'
import { Link } from 'react-router-dom'
import { extractionExamples } from '../../services/mockAiCategorizer'

const extractionCards = [
  ['Python for Data Science Certificate', 'certificate'],
  ['Current Resume', 'resume'],
  ['Campus Event Analytics Platform', 'project'],
  ['Data Analyst Internship Letter', 'internship'],
]

function AICategorization() {
  return <div className="categorization-page"><PageHeader eyebrow="MODULE 02 · INTELLIGENT CATEGORIZATION" title="Your records, understood automatically." copy="This screen demonstrates the intended experience for categories, skills, organizations, dates, and technologies." action={<Link className="primary-button" to="/upload">Add documents</Link>} /><p className="prototype-note">Sample AI Output — these example extractions are illustrative, not generated from your uploads. Uploaded files use local rule-based metadata extraction.</p><section className="ai-flow-banner"><span>Document uploaded</span><i>→</i><span>Text understood</span><i>→</i><span>Skills extracted</span><i>→</i><span>Identity connected</span></section><section className="extraction-layout"><div className="extraction-card-grid">{extractionCards.map(([title, key], index) => <ExtractionCard title={title} extraction={extractionExamples[key]} featured={index === 0} key={key} />)}</div><aside className="category-summary-panel panel"><p className="eyebrow">SAMPLE AI CLASSIFICATION</p><h2>What example records reveal</h2><div>{Object.entries(extractionExamples).map(([key, extraction]) => <CategorySummary category={extraction.category} extraction={extraction} key={key} />)}</div><p>In a production version, extracted evidence would connect skills, projects, and experiences.</p></aside></section></div>
}

export default AICategorization
