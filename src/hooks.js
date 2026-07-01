import { useEffect, useRef, useState } from 'react'

/**
 * useReveal — gắn ref vào element, trả về true khi nó cuộn vào viewport.
 * Dùng để fade/slide-in (IntersectionObserver, chỉ chạy 1 lần).
 */
export function useReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.unobserve(el)
        }
      },
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, shown]
}

/**
 * useCountUp — đếm từ 0 → target bằng requestAnimationFrame (ease-out cubic).
 * Chỉ bắt đầu khi `start` === true (thường nối với useReveal).
 */
export function useCountUp(target, start, duration = 1100) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return
    let raf
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, start, duration])
  return value
}

/**
 * useInterval — setInterval khai báo, an toàn với React (Dan Abramov pattern).
 */
export function useInterval(callback, delay) {
  const saved = useRef(callback)
  useEffect(() => { saved.current = callback }, [callback])
  useEffect(() => {
    if (delay == null) return
    const id = setInterval(() => saved.current(), delay)
    return () => clearInterval(id)
  }, [delay])
}

/**
 * useScrolledPast — true khi window.scrollY vượt ngưỡng (cho nút back-to-top).
 */
export function useScrolledPast(offset = 600) {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return past
}
