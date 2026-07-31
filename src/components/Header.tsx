import { brand } from '../data/team'

const links = [
  { href: '#team', label: 'تیم' },
  { href: '#work', label: 'کارها' },
  { href: '#contact', label: 'تماس' },
]

export function Header() {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label={brand.name}>
        <span className="site-header__mark" aria-hidden="true" />
        <span className="site-header__name">{brand.name}</span>
      </a>
      <nav className="site-header__nav" aria-label="ناوبری اصلی">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
