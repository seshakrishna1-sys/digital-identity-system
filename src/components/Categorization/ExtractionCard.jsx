function ExtractionCard({ title, extraction, featured = false }) {
  return <article className={`extraction-card ${featured ? 'extraction-card--featured' : ''}`}><div className="extraction-card__top"><span>{extraction.category}</span><small>{extraction.confidence}% AI confidence</small></div><h2>{title}</h2><p>{extraction.summary}</p><div className="extraction-meta"><div><small>Organization</small><strong>{extraction.organization}</strong></div><div><small>Date</small><strong>{extraction.date}</strong></div></div><div className="extraction-tags"><small>EXTRACTED SKILLS</small><div>{extraction.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div><div className="extraction-details">{extraction.details.map(([label, value]) => <div key={label}><small>{label}</small><span>{value}</span></div>)}</div></article>
}

export default ExtractionCard
