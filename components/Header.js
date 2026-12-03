import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import useWindowSize from '../hooks/useWindowSize'

import menuIcon from '../public/img/menu.svg'
import menuItems from '../content/menu.json'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const windowWidth = useWindowSize().width
  const isHidden = (isMenuOpen || windowWidth > 768) ? '' : 'hidden';

  return (
    <header>
      <nav className="relative md:fixed md:flex items-center top-0 left-0 bg-white z-50">
        <div className="flex justify-between items-center bg-brand-gray p-4 text-white">
          <div className="text-3xl font-bold">
            <Link aria-current="page" href="/">Kevin K.</Link>
          </div>
          <button type="button" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Image src={menuIcon} alt="menu icon" />
          </button>
        </div>
        <ul className={`flex flex-col gap-4 absolute top-full left-0 w-full bg-white md:static md:flex-row md:w-auto ${isHidden}`}>
          {menuItems.map(({ url, title }) => {
            return (
              <li key={url} className="p-4 w-full uppercase md:w-auto">
                <Link href={url} className="block text-center">{title}</Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}

export default Header