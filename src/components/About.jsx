import { skills } from '../data'
import { useI18n } from '../i18n'
import Reveal from './Reveal'

export default function About() {
  const { t } = useI18n()
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal className="sec-head">
          <div>
            <span className="sec-num">03 — ABOUT</span>
            <h2 className="sec-title">
              {t('sec.about')} <em>{t('sec.aboutEm')}</em>
            </h2>
          </div>
          <p className="sec-desc">{t('sec.aboutDesc')}</p>
        </Reveal>

        <div className="about">
          <Reveal className="txt">
            <p dangerouslySetInnerHTML={{ __html: t('about.p1') }} />
            <p dangerouslySetInnerHTML={{ __html: t('about.p2') }} />
            <p style={{ marginTop: 24 }}>
              <a href="#contact" className="btn btn--y">{t('about.cta')}</a>
            </p>
          </Reveal>

          <Reveal>
            <h3 style={{ fontSize: 20, marginBottom: 16, textTransform: 'uppercase' }}>
              {t('about.skills')}
            </h3>
            <div className="skillgrid">
              {skills.map((s) => (
                <span className="s" key={s}>{s}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
