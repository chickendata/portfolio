import { useReveal } from '../hooks'

/**
 * Wrapper thêm class .reveal/.in khi cuộn vào viewport.
 * `as` cho phép đổi thẻ (div, section, article...).
 */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, shown] = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
