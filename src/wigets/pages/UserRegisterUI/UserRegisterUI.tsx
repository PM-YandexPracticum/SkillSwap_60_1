import { PlaceForm } from '@/shared/ui/PlaceForm'
import { FormUser, type FormUserProps } from '@/wigets/FormUser'
import illustration from '@/shared/image/UserInfo.svg'
import styles from './UserRegisterUI.module.css'
import { HeaderAuth } from '@/wigets/HeaderAuth'
import { Step } from '@/shared/ui/Step'

export interface UserRegisterUIProps extends Omit<FormUserProps, 'className'> {
  onClose?: () => void
}

export const UserRegisterUI = ({ onClose, ...formProps }: UserRegisterUIProps) => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <HeaderAuth />

        <main className={styles.main}>
          <Step step={2}/>

          <div className={styles.cards}>
            <FormUser {...formProps} />

            <PlaceForm className={styles.rightCard}>
              <img src={illustration} alt="Пользователь" className={styles.illustration} />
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
