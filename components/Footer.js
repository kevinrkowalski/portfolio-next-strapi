import Link from 'next/link'

import menuItems from '../content/menu.json'
import { ArrowUp } from './Icons'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="container flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="font-display text-2xl">Kevin Kowalski</Link>
          <p className="mt-1 text-sm text-ink-500">&copy; {year} Kevin Kowalski. Web developer in Massachusetts.</p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-ink-600">
            {menuItems.map(({ url, title }) => (
              <li key={url}><Link href={url} className="transition hover:text-ink">{title}</Link></li>
            ))}
            <li>
              <a href="#top" className="inline-flex items-center gap-2 font-medium text-ink transition hover:text-sage-600">
                Back to top <ArrowUp />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
