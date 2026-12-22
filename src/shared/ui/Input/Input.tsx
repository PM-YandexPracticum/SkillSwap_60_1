import type React from 'react'
import { useState, useId } from 'react'
import styles from './Input.module.css'

export interface InputProps {
  type?: 'text' | 'email' | 'password' | 'search' | 'date'
  label?: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  error?: string
  invalid?: boolean
  helperText?: string
  disabled?: boolean
  id?: string
  name?: string
  readOnly?: boolean
  onClick?: (event: React.MouseEvent<HTMLInputElement>) => void
  autoComplete?: string
  min?: string
  max?: string
}

const CALENDAR_ICON_URL = '/images/svg/Calendar.svg'

export const Input = ({
  type = 'text',
  label,
  value,
  onChange,
  error,
  helperText,
  disabled = false,
  readOnly,
  onClick,
  autoComplete,
  id,
  invalid = false,
  min,
  max,
  ...inputProps
}: InputProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const generatedId = useId()
  const inputId = id || generatedId
  const descriptionId = `${inputId}-description`
  const description = error || helperText
  const isInvalid = invalid || Boolean(error)
  const isPassword = type === 'password'

  return (
    <div className={styles.container}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.inputWrapper}>
        {type === 'search' && (
          <svg
            className={styles.searchIcon}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" strokeLinecap="round" />
          </svg>
        )}
        <input
          {...inputProps}
          id={inputId}
          type={isPassword && isPasswordVisible ? 'text' : type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          readOnly={readOnly}
          onClick={onClick}
          autoComplete={autoComplete}
          disabled={disabled}
          min={min}
          max={max}
          aria-invalid={isInvalid}
          aria-describedby={description ? descriptionId : undefined}
          className={`${styles.input} ${isInvalid ? styles.error : ''}`}
        />
        {type === 'date' && (
          <img
            src={CALENDAR_ICON_URL}
            alt="календарь"
            className={styles.calendarIcon}
            aria-hidden="true"
          />
        )}

        {isPassword && (
          <button
            type="button"
            className={styles.togglePassword}
            onClick={() => setIsPasswordVisible((prev) => !prev)}
            disabled={disabled}
            aria-label={isPasswordVisible ? 'Скрыть пароль' : 'Показать пароль'}
          >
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
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
              {isPasswordVisible && <path d="M3 3l18 18" />}
            </svg>
          </button>
        )}
      </div>
      {description && (
        <span id={descriptionId} className={error ? styles.errorText : styles.helperText}>
          {description}
        </span>
      )}
    </div>
  )
}