import { useState } from 'react'
import { projects } from '../data'
import { useI18n } from '../i18n'
import Reveal from './Reveal'
import Carousel from './Carousel'
import ProjectLink from './ProjectLink'
import ProjectNote from './ProjectNote'

function ProjectCard({ p, index, lang, hint }) {
  // nghiêng nhẹ theo con trỏ — tăng cảm giác "sticker" của brutalism
  const [tf, setTf] = useState('')
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setTf(`translate(-4px,-4px) rotate(${x * 1.2}deg) perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`)
  }
  const num = String(index + 1).padStart(2, '0')

  return (
    <Reveal
      as="article"
      className={`card ${p.color} ${p.featured ? 'feat' : ''}`}
      style={{ transform: tf }}
      onPointerMove={onMove}
      onPointerLeave={() => setTf('')}
    >
      <div className="cardtop">
        <div>
          <span className="ptag">{p.tag[lang]}</span>
          <h3>{p.title}</h3>
          <p className="blurb">{p.blurb[lang]}</p>
        </div>
        {p.featured && <span className="featbadge">{p.badge[lang]}</span>}
        {!p.featured && <span className="idx">{num}</span>}
      </div>
      <div className="body">
        <div className="stack">
          {p.stack.map((s) => (
            <span className="chip" key={s}>{s}</span>
          ))}
        </div>
        <ProjectNote text={p.note?.[lang]} icon={p.note?.icon} />
        <div className="card-links">
          {p.links.map((l, i) => (
            <ProjectLink key={i} link={l} lang={lang} hint={hint} />
          ))}
        </div>
      </div>
      {p.featured && <span className="idx">{num}</span>}
    </Reveal>
  )
}

export default function Projects() {
  const { t, lang } = useI18n()
  const [view, setView] = useState('slide')
  const hint = t('linkHint')

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <Reveal className="sec-head">
          <div>
            <span className="sec-num">01 — WORK</span>
            <h2 className="sec-title">
              {t('sec.work')} <em>{t('sec.workEm')}</em>
            </h2>
          </div>
          <div className="sec-side">
            <p className="sec-desc">{t('sec.workDesc')}</p>
            <div className="viewtoggle" role="tablist" aria-label={t('slides.view')}>
              <button
                role="tab"
                aria-selected={view === 'slide'}
                className={view === 'slide' ? 'on' : ''}
                onClick={() => setView('slide')}
              >
                ▤ {t('slides.slide')}
              </button>
              <button
                role="tab"
                aria-selected={view === 'grid'}
                className={view === 'grid' ? 'on' : ''}
                onClick={() => setView('grid')}
              >
                ▦ {t('slides.grid')}
              </button>
            </div>
          </div>
        </Reveal>

        {view === 'slide' ? (
          <Carousel />
        ) : (
          <div className="projects">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} p={p} index={i} lang={lang} hint={hint} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
