import { profile } from '../data'
import { useI18n } from '../i18n'

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer>
      <div className="wrap">
        <p className="mono">
          © 2026 {profile.name} · {t('footer.design')} <span className="heart">♥</span>
        </p>
        <p className="mono" style={{ marginTop: 6, fontSize: 11, opacity: 0.6 }}>
          {t('footer.tag')}
        </p>
      </div>
    </footer>
  )
}
