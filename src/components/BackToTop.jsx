import { useScrolledPast } from '../hooks'

export default function BackToTop() {
  const show = useScrolledPast(600)
  return (
    <button
      id="top"
      className={show ? 'show' : ''}
      aria-label="Lên đầu trang"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  )
}
