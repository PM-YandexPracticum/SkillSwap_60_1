import { useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'neutral' | 'ghost' | 'tag'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  to?: string
}

export const Button = ({
  children,
  variant = 'primary',
  icon,
  iconPosition = 'left',
  fullWidth = false,
  to,
  className,
  type = 'button',
  disabled = false,
  onClick,
  ...rest
}: ButtonProps) => {
  const [isRemoved, setIsRemoved] = useState(false)

  const buttonClassName = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : '',
    disabled ? styles.disabled : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  if (variant === 'tag') {
    if (isRemoved) return null

    const handleRemoveClick = (e: MouseEvent<HTMLButtonElement>) => {
      if (disabled) return
      if (onClick) {
        onClick(e)
      } else {
        setIsRemoved(true)
      }
    }

    return (
      <div className={buttonClassName}>
        <span className={styles.text}>{children}</span>

        <button
          type="button"
          className={styles.icon}
          aria-label="Удалить"
          disabled={disabled}
          onClick={handleRemoveClick}
          {...rest}
        >
          ×
        </button>
      </div>
    )
  }

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}

      <span className={styles.text}>{children}</span>

      {icon && iconPosition === 'right' && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  )

  if (to) {
    return (
      <Link
        to={to}
        className={buttonClassName}
        aria-disabled={disabled}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault()
            return
          }
          onClick?.(e as unknown as MouseEvent<HTMLButtonElement>)
        }}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      className={buttonClassName}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {content}
    </button>
  )
}