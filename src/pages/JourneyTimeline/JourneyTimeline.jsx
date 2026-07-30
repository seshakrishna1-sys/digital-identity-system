import { useMemo, useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import { identityData } from '../../services/identityData'

function JourneyTimeline() {
  const [year, setYear] = useState('All years')
  const [category, setCategory] = useState('All categories')
  const years = [...new Set(identityData.timeline.map((item) => item.year))].sort((a, b) => b - a)
  const categories = [...new Set(identityData.timeline.map((item) => item.category))]
  const milestones = useMemo(() => identityData.timeline.filter((item) => (year === 'All years' || item.year === Number(year)) && (category === 'All categories' || item.category === category)), [year, category])

  return <div className="journey-timeline-page"><PageHeader eyebrow="MODULE 04 · DIGITAL JOURNEY TIMELINE" title="A connected view of your growth." copy="Explore chronological milestones and trace each story back to its originating evidence in a production integration." /><p className="prototype-note">Prototype Preview — timeline milestones below use curated sample metadata until document-to-timeline mapping is connected.</p><section className="timeline-toolbar panel" aria-label="Timeline filters"><div><p className="eyebrow">EXPLORE MILESTONES</p><strong>{milestones.length} {milestones.length === 1 ? 'milestone' : 'milestones'} shown</strong></div><div className="timeline-filters"><label>Year<select value={year} onChange={(event) => setYear(event.target.value)}><option>All years</option>{years.map((itemYear) => <option value={itemYear} key={itemYear}>{itemYear}</option>)}</select></label><label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option>All categories</option>{categories.map((itemCategory) => <option key={itemCategory}>{itemCategory}</option>)}</select></label></div></section><section className="panel timeline-panel">{milestones.length ? milestones.map((item) => <article className="journey-item" key={item.title}><span className="journey-item__year">{item.year}</span><div className="journey-item__track"><i /></div><div className="journey-item__content"><div className="journey-item__meta"><span>{item.date}</span><small>{item.category}</small></div><h2>{item.title}</h2><p>{item.description}</p><div className="journey-skills" aria-label={`Related skills: ${item.skills.join(', ')}`}>{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></article>) : <div className="timeline-empty"><span>⌕</span><h2>No milestones found</h2><p>Try a different year or category.</p></div>}</section></div>
}

export default JourneyTimeline
