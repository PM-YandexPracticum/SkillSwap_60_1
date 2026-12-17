import styles from './ModalNotification.module.css'
import { Button } from '../Button'

export interface ModalNotificationProps {
  title: string
  subtitle: string
  date: string
  hasButton?: boolean
  buttonTo?: string
  onButtonClick?: () => void
}

export function ModalNotification({
  title,
  subtitle,
  date,
  hasButton,
  buttonTo,
  onButtonClick,
}: ModalNotificationProps) {
  return (
    <div className={styles.container} aria-label="Уведомление">
      <div className={styles.body}>
        <div className={styles.iconContainer}></div>
        <div className={styles.textContainer}>
          <p className={styles.mainText}>{title}</p>
          <p className={styles.secondaryText}>{subtitle}</p>
        </div>
        <span className={styles.date}>{date}</span>
      </div>
      {hasButton && (
        <div className={styles.buttonContainer}>
          <Button variant="primary" to={buttonTo} onClick={onButtonClick} className={styles.button}>
            Перейти
          </Button>
        </div>
      )}
    </div>
  )
}
