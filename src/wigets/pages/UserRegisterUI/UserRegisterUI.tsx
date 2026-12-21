import { Logo } from '@/shared/ui/Logo'
import { Button } from '@/shared/ui/Button'
import { PlaceForm } from '@/shared/ui/PlaceForm'
import { FormUser, type FormUserProps } from '@/wigets/FormUser'
import illustration from './user-info.svg'
import styles from './UserRegisterUI.module.css'

export interface UserRegisterUIProps extends Omit<FormUserProps, 'className'> {
  onClose?: () => void
}

export const UserRegisterUI = ({ onClose, ...formProps }: UserRegisterUIProps) => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <Logo />
          <Button variant="ghost" onClick={onClose}>
            Закрыть ×
          </Button>
        </header>

        <main className={styles.main}>
          <div className={styles.progressBlock}>
            <p className={styles.stepTitle}>Шаг 2 из 3</p>
            <div className={styles.progressBar} aria-hidden="true">
              <span className={`${styles.segment} ${styles.segmentActive}`} />
              <span className={`${styles.segment} ${styles.segmentActive}`} />
              <span className={styles.segment} />
            </div>
          </div>

          <div className={styles.cards}>
            <FormUser {...formProps} />

            <PlaceForm className={styles.rightCard}>
              <img src={illustration} alt="" className={styles.illustration} />
              <h2 className={styles.infoTitle}>Расскажите немного о себе</h2>
              <p className={styles.infoText}>
                Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена
              </p>
            </PlaceForm>
          </div>
        </main>
      </div>
    </div>
  )
}
