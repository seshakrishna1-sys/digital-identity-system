function CategorySummary({ category, extraction }) {
  return <article className="category-summary"><span>{category[0]}</span><div><strong>{category}</strong><small>{extraction.skills.length} skills extracted</small></div><b>{extraction.confidence}%</b></article>
}

export default CategorySummary
