import { ArrowUpRight } from './Icons'

export const TechTags = ({ tags = [], className = '' }) => {
  if (!tags.length) return null
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Technologies">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-sage-200 bg-sage-50 px-3 py-1 text-xs font-medium tracking-wide text-sage-800">
          {tag}
        </li>
      ))}
    </ul>
  )
}

export const ProjectLinks = ({ links = [], title, className = '' }) => {
  if (!links.length) return null
  return (
    <div className={`flex flex-wrap gap-x-6 gap-y-3 ${className}`}>
      {links.map(({ label, url }) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="link-arrow">
          {label} <ArrowUpRight /><span className="sr-only"> for {title} (opens in a new tab)</span>
        </a>
      ))}
    </div>
  )
}
