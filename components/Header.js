import Link from 'next/link'
import { useState } from 'react'

import menuItems from '../content/menu.json'
import { MenuIcon } from './Icons'

const isContact = (item) => item.url === '/#contact'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const links = menuItems.filter((item) => item.inHeader !== false && !isContact(item))
  const contact = menuItems.find(isContact)
  const close = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-paper/90 backdrop-blur-md">
      <nav className="container flex h-[4.5rem] items-center justify-between" aria-label="Main navigation">
        <Link href="/" className="group flex items-baseline gap-1.5" onClick={close}>
          <span className="font-display text-[1.65rem] leading-none tracking-tight">Kevin Kowalski</span>
          <span className="h-1.5 w-1.5 rounded-full bg-sage-500 transition group-hover:scale-125" aria-hidden="true" />
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          <ul className="flex items-center gap-8 text-sm font-medium text-ink-700">
            {links.map(({ url, title }) => (
              <li key={url}>
                <Link href={url} className="transition hover:text-sage-600">{title}</Link>
              </li>
            ))}
          </ul>
          {contact && (
            <Link href={contact.url} className="btn-primary !px-5 !py-2.5">{contact.title}</Link>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink md:hidden"
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <MenuIcon open={isMenuOpen} />
        </button>
      </nav>

      <div id="mobile-menu" className={`border-t border-ink/5 bg-paper md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
        <ul className="container flex flex-col py-3">
          {links.map(({ url, title }) => (
            <li key={url}>
              <Link href={url} className="block border-b border-ink/5 py-3.5 text-lg" onClick={close}>{title}</Link>
            </li>
          ))}
          {contact && (
            <li className="pt-4 pb-2">
              <Link href={contact.url} className="btn-primary w-full" onClick={close}>{contact.title}</Link>
            </li>
          )}
        </ul>
      </div>
    </header>
  )
}

export default Header
