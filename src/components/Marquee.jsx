/**
 * Marquee vô tận — render đoạn nội dung 2 lần để cuộn liền mạch (translateX -50%).
 * `variant`: '' | 'alt' | 'dark'. `items` là mảng chuỗi, ngăn cách bằng ✦.
 */
export default function Marquee({ items, variant = '' }) {
  const seg = (
    <span className="seg">
      {items.map((it, i) => (
        <span key={i}>
          {it} {i < items.length - 1 && <span className="star">✦</span>}{' '}
        </span>
      ))}
      <span className="star">✦</span>
    </span>
  )
  return (
    <div className={`marquee ${variant}`}>
      <div className="marquee-track">
        {seg}
        {seg}
      </div>
    </div>
  )
}
