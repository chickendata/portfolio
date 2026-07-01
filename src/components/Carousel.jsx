import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../data'
import { useI18n } from '../i18n'
import ProjectLink from './ProjectLink'
import ProjectNote from './ProjectNote'

const AUTOPLAY_MS = 5200
const pad = (n) => String(n).padStart(2, '0')

function Slide({ p, i, n, lang, t, active }) {
  const tab = active ? 0 : -1
  return (
    <article className={`slide ${p.color}`} aria-hidden={!active} aria-roledescription="slide" aria-label={`${i + 1} / ${n}: ${p.title}`}>
      <div className="left">
        <div className="sl-top">
          <span className="sl-num">{pad(i + 1)}<span className="sl-of"> / {pad(n)}</span></span>
          <span className="sl-tag">{p.tag[lang]}</span>
        </div>
        <div className="sl-icon" aria-hidden="true">{p.icon}</div>
        <h3 className="sl-title">{p.title}</h3>
      </div>

      <div className="right">
        <p className="sl-blurb">{p.blurb[lang]}</p>
        <div>
          <div className="sl-hl-h mono">{t('slides.hl')}</div>
          <ul className="sl-hl">
            {p.highlights[lang].map((h, k) => <li key={k}>{h}</li>)}
          </ul>
        </div>
        <div className="stack">
          {p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
        </div>
        <ProjectNote text={p.note?.[lang]} icon={p.note?.icon} />
        <div className="card-links">
          {p.links.map((l, k) => (
            <ProjectLink key={k} link={l} lang={lang} hint={t('linkHint')} tabIndex={tab} />
          ))}
        </div>
      </div>
    </article>
  )
}

export default function Carousel() {
  const { t, lang } = useI18n()
  const n = projects.length
  const [index, setIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [paused, setPaused] = useState(false)
  const startX = useRef(0)
  const moved = useRef(0)
  const captured = useRef(false)
  const vpRef = useRef(null)

  const go = useCallback((i) => setIndex(((i % n) + n) % n), [n])
  const next = useCallback(() => setIndex((i) => (i + 1) % n), [n])
  const prev = useCallback(() => setIndex((i) => (i - 1 + n) % n), [n])

  // autoplay — tạm dừng khi hover/kéo, tôn trọng prefers-reduced-motion
  useEffect(() => {
    if (paused) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(next, AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [paused, index, next])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next() }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
  }

  // kéo / vuốt bằng Pointer Events (chuột + cảm ứng)
  // LƯU Ý: KHÔNG capture pointer ngay ở pointerdown — nếu không click vào
  // link con (live demo / source) sẽ bị nuốt. Chỉ capture khi đã kéo >8px.
  const onDown = (e) => {
    setDragging(true)
    setPaused(true)
    startX.current = e.clientX
    moved.current = 0
    captured.current = false
  }
  const onMove = (e) => {
    if (!dragging) return
    const dx = e.clientX - startX.current
    moved.current = dx
    if (!captured.current && Math.abs(dx) > 8) {
      e.currentTarget.setPointerCapture?.(e.pointerId)
      captured.current = true
    }
    if (captured.current) setDragX(dx)
  }
  const onUp = (e) => {
    if (!dragging) return
    setDragging(false)
    if (captured.current) e.currentTarget.releasePointerCapture?.(e.pointerId)
    captured.current = false
    const w = vpRef.current?.offsetWidth || 1
    const threshold = Math.min(120, w * 0.18)
    if (moved.current <= -threshold) next()
    else if (moved.current >= threshold) prev()
    setDragX(0)
    setTimeout(() => setPaused(false), 500)
  }
  // tránh kích hoạt link khi vừa kéo
  const onClickCapture = (e) => {
    if (Math.abs(moved.current) > 8) {
      e.preventDefault()
      e.stopPropagation()
      moved.current = 0
    }
  }

  const trackStyle = {
    transform: `translateX(calc(${-index * 100}% + ${dragX}px))`,
    transition: dragging ? 'none' : 'transform .5s var(--ease)',
  }

  return (
    <div
      className="carousel"
      tabIndex={0}
      onKeyDown={onKey}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label={t('sec.work') + ' ' + t('sec.workEm')}
    >
      <div
        className="viewport"
        ref={vpRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClickCapture={onClickCapture}
      >
        <div className="track" style={trackStyle}>
          {projects.map((p, i) => (
            <Slide key={p.id} p={p} i={i} n={n} lang={lang} t={t} active={i === index} />
          ))}
        </div>
      </div>

      <div className="cba">
        <button className="cbtn" onClick={prev} aria-label={t('slides.prev')}>←</button>

        <div className="dots" role="tablist">
          {projects.map((p, i) => (
            <button
              key={p.id}
              className={`dot ${i === index ? 'on' : ''}`}
              onClick={() => go(i)}
              role="tab"
              aria-selected={i === index}
              aria-label={`${i + 1}. ${p.title}`}
            />
          ))}
        </div>

        <button className="cbtn" onClick={next} aria-label={t('slides.next')}>→</button>
      </div>

      <div className="cmeta">
        <span className="counter">{pad(index + 1)}<span> / {pad(n)}</span></span>
        <div className="progress" key={index} aria-hidden="true">
          <span style={{ animationDuration: `${AUTOPLAY_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} />
        </div>
        <span className="dragHint mono">{t('slides.drag')}</span>
      </div>
    </div>
  )
}
