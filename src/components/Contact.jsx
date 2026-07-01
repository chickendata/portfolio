import { profile } from '../data'
import { useI18n } from '../i18n'
import Reveal from './Reveal'

export default function Contact() {
  const { t } = useI18n()
  return (
    <section className="section" id="contact">
      <div className="wrap">
        <Reveal className="contact">
          <div className="ghost-shape" />
          <div className="ghost-shape two" />
          <h2>
            {t('contact.h')} <span className="hl">{t('contact.hl')}</span>
          </h2>
          <p dangerouslySetInnerHTML={{ __html: t('contact.p') }} />
          <div className="links">
            <a className="btn btn--y" href={`mailto:${profile.email}`}>{t('contact.email')}</a>
            <a className="btn btn--p" href={profile.github} target="_blank" rel="noopener noreferrer">
              {t('contact.github')}
            </a>
            <a
              className="btn btn--ghost"
              href={`tel:${profile.phone}`}
              style={{ background: 'var(--cyan)', color: '#0a0a0a' }}
            >
              {t('contact.phone')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
