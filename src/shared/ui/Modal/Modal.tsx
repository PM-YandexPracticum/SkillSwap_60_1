import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import styles from './Modal.module.css'

export type ModalVariant = 'dialog' | 'popover'

export interface ModalProps {
  isOpen: boolean
  onClose?: () => void
  children: ReactNode
  variant?: ModalVariant
  bordered?: boolean
  className?: string
  backdropClassName?: string
  style?: CSSProperties
}

export const Modal = ({
  isOpen,
  onClose,
  children,
  variant = 'dialog',
  bordered,
  className = '',
  backdropClassName = '',
  style,
}: ModalProps) => {
  const [internalOpen, setInternalOpen] = useState(isOpen)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    setInternalOpen(isOpen)
  }, [isOpen])

  const handleClose = useCallback(() => {
    setInternalOpen(false)
    onCloseRef.current?.()
  }, [])

  useEffect(() => {
    if (!internalOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [internalOpen, handleClose])

  if (!internalOpen) {
    return null
  }

  const hasBorder = bordered ?? variant === 'popover'

  return (
    <div
      className={`${styles.backdrop} ${styles[variant]} ${backdropClassName}`}
      onClick={handleClose}
    >
      <div
        className={`${styles.modal} ${hasBorder ? styles.bordered : ''} ${className}`}
        style={style}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}
