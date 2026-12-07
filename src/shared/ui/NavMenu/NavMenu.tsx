import { Link } from 'react-router-dom'
import arrowIcon from './Arrow.svg'
import styles from './NavMenu.module.css'

interface NavMenuProps {
  text: string
  to?: string
  onClick?: () => void
  hasArrow?: boolean
  isOpen?: boolean
}

export const NavMenu = ({ text, to, onClick, hasArrow = false, isOpen = false }: NavMenuProps) => {
  if (to) {
    return (
      <Link to={to} className={styles.navItem}>
        {text}
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={styles.navItem}
      aria-expanded={hasArrow ? isOpen : undefined}
    >
      <span>{text}</span>
      {hasArrow && (
        <img
          src={arrowIcon}
          alt=""
          aria-hidden="true"
          className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}
        />
      )}
    </button>
  )
}
