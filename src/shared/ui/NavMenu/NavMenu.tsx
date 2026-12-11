import { Link } from 'react-router-dom'
import ArrowIcon from './Arrow.svg?react'
import styles from './NavMenu.module.css'

interface NavMenuProps {
  text: string
  to?: string
  onClick?: () => void
  hasArrow?: boolean
  isOpen?: boolean
  color?: string
}

export const NavMenu = ({
  text,
  to,
  onClick,
  hasArrow = false,
  isOpen = false,
  color,
}: NavMenuProps) => {
  if (to) {
    return (
      <Link to={to} className={styles.navItem} style={{ color }}>
        {text}
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={styles.navItem}
      style={{ color }}
      aria-expanded={hasArrow ? isOpen : undefined}
    >
      <span>{text}</span>
      {hasArrow && (
        <ArrowIcon
          aria-hidden="true"
          className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}
        />
      )}
    </button>
  )
}