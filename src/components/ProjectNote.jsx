/**
 * Ô ghi chú nhỏ kiểu sticker brutalist cho 1 dự án
 * (vd: backend đang ngủ, thẻ test thanh toán...).
 * Không render gì nếu không có text.
 */
export default function ProjectNote({ text, icon = '💡' }) {
  if (!text) return null
  return (
    <div className="note" role="note">
      <span className="note-ic" aria-hidden="true">{icon}</span>
      <span>{text}</span>
    </div>
  )
}
