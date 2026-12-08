import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'
import { Link } from 'react-router-dom'

export type ButtonVariant = 'primary' | 'secondary' | 'neutral' | 'ghost'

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
  ...rest
}: ButtonProps) => {
  const buttonClassName = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : '',
    disabled ? styles.disabled : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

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
          if (disabled) e.preventDefault()
        }}
      >
        {content}
      </Link>
    )
  }

  return (
    <button type={type} className={buttonClassName} disabled={disabled} {...rest}>
      {content}
    </button>
  )
}
