import { useState } from 'react'
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Notification.module.css'

export interface NotificationProps {
  message: string
  to?: string
  icon?: ReactNode
  actionLabel?: string
  className?: string
  onClose?: () => void
  onClick?: () => void
}

const DefaultBulbIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 18h6" />
    <path d="M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.8 10.65c.65.54 1.05 1.32 1.15 2.16L9.5 17h5l.15-1.19c.1-.84.5-1.62 1.15-2.16A6 6 0 0 0 12 3Z" />
    <path d="M12 1v1" />
    <path d="M4.22 4.22l.7.7" />
    <path d="M1 12h1" />
    <path d="M22 12h1" />
    <path d="M19.08 4.92l.7-.7" />
  </svg>
)

const CloseIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M4 4l8 8" />
    <path d="M12 4l-8 8" />
  </svg>
)

export const Notification = ({
  message,
  to,
  icon,
  actionLabel = 'Перейти',
  className,
  onClose,
  onClick,
}: NotificationProps) => {
  const [isVisible, setIsVisible] = useState(true)
  const navigate = useNavigate()

  if (!isVisible) {
    return null
  }

  const isInteractive = Boolean(to || onClick)

  const handleBodyClick = () => {
    onClick?.()
    if (to) {
      navigate(to)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!isInteractive) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleBodyClick()
    }
  }

  const handleClose = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    setIsVisible(false)
    onClose?.()
  }

  const rootClassName = [
    styles.notification,
    isInteractive ? styles.interactive : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={rootClassName}
      role={isInteractive ? 'button' : 'status'}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={isInteractive ? handleBodyClick : undefined}
      onKeyDown={isInteractive ? handleKeyDown : undefined}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon ?? <DefaultBulbIcon />}
      </span>

      <span className={styles.message} title={message}>
        {message}
      </span>

      {isInteractive && actionLabel && (
        <span className={styles.actionBadge} aria-hidden="true">
          {actionLabel}
        </span>
      )}

      <button
        type="button"
        className={styles.closeButton}
        onClick={handleClose}
        aria-label="Закрыть уведомление"
      >
        <CloseIcon />
      </button>
    </div>
  )
}
