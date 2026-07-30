import { useState } from 'react'

function PortfolioLinkForm({ onAddLink }) {
  const [url, setUrl] = useState('')
  const submitLink = (event) => { event.preventDefault(); if (onAddLink(url)) setUrl('') }
  return <section className="portfolio-link panel"><p className="eyebrow">PORTFOLIO LINKS</p><h2>Connect your work online.</h2><p>Add a GitHub repository, LinkedIn profile, or personal portfolio to include it in your identity.</p><form onSubmit={submitLink}><input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://github.com/your-project" aria-label="Portfolio link" /><button className="secondary-button" type="submit">Add link</button></form><div className="portfolio-link__types"><span>GitHub</span><span>LinkedIn</span><span>Portfolio</span></div></section>
}

export default PortfolioLinkForm
