import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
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

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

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

  const modalRef = useRef<HTMLDivElement | null>(null)
  const prevActiveElementRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    setInternalOpen(isOpen)
  }, [isOpen])

  const handleClose = useCallback(() => {
    setInternalOpen(false)
    onCloseRef.current?.()
  }, [])

  useEffect(() => {
    if (!internalOpen) return

    prevActiveElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const modalEl = modalRef.current
    if (modalEl) {
      const focusables = Array.from(
        modalEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null)

      if (focusables.length > 0) {
        focusables[0].focus()
      } else {
        modalEl.focus()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose()
        return
      }

      if (event.key !== 'Tab' || !modalRef.current) return

      const focusables = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null)

      if (focusables.length === 0) {
        event.preventDefault()
        modalRef.current.focus()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !modalRef.current.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else {
        if (active === last || !modalRef.current.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)

      const prevEl = prevActiveElementRef.current
      if (prevEl && prevEl.isConnected) {
        prevEl.focus()
      }
    }
  }, [internalOpen, handleClose])

  if (!internalOpen) {
    return null
  }

  const hasBorder = bordered ?? variant === 'popover'

  return createPortal(
    <div
      className={`${styles.backdrop} ${styles[variant]} ${backdropClassName}`}
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        className={`${styles.modal} ${hasBorder ? styles.bordered : ''} ${className}`}
        style={style}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body
  )
}