import { stats } from '../data'
import { useI18n } from '../i18n'
import { useReveal, useCountUp } from '../hooks'
import Reveal from './Reveal'

function StatCard({ stat, lang }) {
  const [ref, shown] = useReveal(0.6)
  const value = useCountUp(stat.value, shown)
  return (
    <div className="stat" ref={ref}>
      <div className="num">
        {value}
        {value === stat.value ? stat.suffix : ''}
      </div>
      <div className="lbl">{stat.label[lang]}</div>
    </div>
  )
}

export default function Stats() {
  const { t, lang } = useI18n()
  return (
    <section className="section" id="stats">
      <div className="wrap">
        <Reveal className="sec-head">
          <div>
            <span className="sec-num">02 — NUMBERS</span>
            <h2 className="sec-title">
              {t('sec.num')} <em>{t('sec.numEm')}</em>
            </h2>
          </div>
        </Reveal>
        <div className="stats">
          {stats.map((s) => (
            <StatCard key={s.label.en} stat={s} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  )
}
