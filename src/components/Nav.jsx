import { useState } from 'react'
import { profile } from '../data'
import { useI18n } from '../i18n'
import { useTheme } from '../theme'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { t, lang, toggle } = useI18n()
  const { theme, toggle: toggleTheme } = useTheme()

  const links = [
    { href: '#projects', label: t('nav.projects') },
    { href: '#stats', label: t('nav.stats') },
    { href: '#about', label: t('nav.about') },
  ]

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top-anchor" className="brand">
          <span className="dot" /> {profile.initial}
          <span style={{ color: 'var(--yellow)' }}>.</span>DEV
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
            {t('nav.contact')}
          </a>
        </nav>

        <div className="nav-controls">
          <button
            className="icon-btn"
            onClick={toggle}
            aria-label="Đổi ngôn ngữ / Switch language"
            title="VI / EN"
          >
            {lang === 'vi' ? '🇻🇳 VI' : '🇬🇧 EN'}
          </button>
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Sáng / Tối — Light / Dark"
            title="Light / Dark"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button className="burger" aria-label="menu" onClick={() => setOpen((o) => !o)}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}
