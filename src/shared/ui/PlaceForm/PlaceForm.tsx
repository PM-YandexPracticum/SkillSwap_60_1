import type { ReactNode } from 'react'
import styles from './PlaceForm.module.css'

export interface PlaceFormProps {
  children: ReactNode
}

export const PlaceForm = ({ children }: PlaceFormProps) => {
  return <div className={styles.container}>{children}</div>
}
