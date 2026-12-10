import type { ReactNode } from 'react'
import styles from './PlaceForm.module.css'

export interface PlaceFormProps {
  children: ReactNode
  className?: string
}

export const PlaceForm = ({ children, className }: PlaceFormProps) => {
  const containerClassName = [styles.container, className].filter(Boolean).join(' ')

  return <div className={containerClassName}>{children}</div>
}
