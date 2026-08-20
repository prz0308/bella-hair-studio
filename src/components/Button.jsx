import { Link } from 'react-router-dom'
import './Button.css'

/**
 * variant: 'solid' | 'outline' | 'ghost'
 * If `to` is provided renders a Link, otherwise a button.
 */
export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'solid',
  type = 'button',
  className = '',
  ...rest
}) {
  const cls = `btn btn--${variant} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        <span>{children}</span>
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
        <span>{children}</span>
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={cls} {...rest}>
      <span>{children}</span>
    </button>
  )
}
