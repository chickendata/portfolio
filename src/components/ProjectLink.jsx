import { useState } from 'react'

/**
 * Link của dự án. Nếu link.href == null (placeholder) → là <button>
 * bấm vào hiện nhắc "thêm link sau". Có link thật → <a> mở tab mới.
 * tabIndex để ẩn focus khi slide không active.
 */
export default function ProjectLink({ link, lang, hint, tabIndex = 0 }) {
  const [showHint, setShowHint] = useState(false)
  const label = link.label[lang]
  const cls = `lk ${link.alt ? 'alt' : ''}`

  if (!link.href) {
    return (
      <button
        type="button"
        className={cls}
        tabIndex={tabIndex}
        onClick={() => {
          setShowHint(true)
          setTimeout(() => setShowHint(false), 1500)
        }}
      >
        {showHint ? hint : label}
      </button>
    )
  }
  return (
    <a className={cls} href={link.href} target="_blank" rel="noopener noreferrer" tabIndex={tabIndex}>
      {label}
    </a>
  )
}
