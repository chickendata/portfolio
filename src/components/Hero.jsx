import { useState } from 'react'
import { profile, rotatorWords } from '../data'
import { useI18n } from '../i18n'
import { useInterval } from '../hooks'
import Reveal from './Reveal'

const EMOJIS = ['🧑‍💻', '👨‍💻', '👩‍💻', '🚀', '⚡', '🔥', '🤖']

export default function Hero() {
  const { t, lang } = useI18n()
  const words = rotatorWords[lang]
  const [wi, setWi] = useState(0)
  const [ei, setEi] = useState(0)
  const [pop, setPop] = useState(false)

  useInterval(() => setWi((w) => (w + 1) % words.length), 2200)

  const shuffleEmoji = () => {
    setEi((e) => (e + 1) % EMOJIS.length)
    setPop(true)
    setTimeout(() => setPop(false), 200)
  }

  return (
    <section className="hero">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">
            <span className="tag" style={{ background: 'var(--lime)' }}>
              <span className="pulse" />{t('hero.open')}
            </span>
            <span className="tag">{t('hero.loc')}</span>
          </div>

          <h1 className="hero-title">
            <span>{t('hero.line1')}</span>
            <span>{t('hero.line2')}</span>
            <span className="rotator-line">
              <span className="rotator" key={words[wi % words.length]}>
                {words[wi % words.length]}
              </span>
            </span>
          </h1>

          <p
            className="hero-sub"
            dangerouslySetInnerHTML={{ __html: t('hero.sub', { name: profile.name, role: profile.role }) }}
          />

          <div className="hero-cta">
            <a href="#projects" className="btn btn--p">{t('hero.cta1')}</a>
            <a href="#contact" className="btn btn--ghost">{t('hero.cta2')}</a>
          </div>

          <div className="hero-badges">
            <span className="tag">⚡ Next.js</span>
            <span className="tag">🎮 Realtime</span>
            <span className="tag">🤖 AI / LLM</span>
            <span className="tag">🐧 DevOps</span>
            <span className="tag">💳 Payments</span>
          </div>
        </div>

        <Reveal as="div" className="id-card box" onClick={shuffleEmoji} title={t('hero.tap')}>
          <div className="stamp">FULL<br />STACK<br />★★★</div>
          <div className="inner">
            <div className="photo">
              <img className="photo-img" src="/assets/anh_the.png" alt={profile.name} loading="lazy" />
              <span className="emoji" style={{ transform: pop ? 'scale(1.3) rotate(10deg)' : 'none' }}>
                {EMOJIS[ei]}
              </span>
            </div>
            <div className="meta">
              <div>
                <div className="name">{profile.name}</div>
                <div className="role mono">// {profile.role.toLowerCase()}</div>
              </div>
              <div className="mono" style={{ fontSize: 11, textAlign: 'right' }}>
                ID·2026<br />★ OPEN
              </div>
            </div>
          </div>
          <div className="open">{t('hero.building')}</div>
        </Reveal>
      </div>
    </section>
  )
}
