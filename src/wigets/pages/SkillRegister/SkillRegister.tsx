import { Logo } from '@/shared/ui/Logo'
import { Button } from '@/shared/ui/Button'
import { PlaceForm } from '@/shared/ui/PlaceForm'
import { FormSkill, type FormSkillProps } from '@/wigets/FormSkill'
import styles from './SkillRegister.module.css'
import illustration from './assets/school-board.svg'

export interface SkillRegisterProps extends FormSkillProps {
  onClose?: () => void
}

export const SkillRegister = ({ onClose, ...formProps }: SkillRegisterProps) => {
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
            <p className={styles.stepTitle}>Шаг 3 из 3</p>

            <div className={styles.progressBar} aria-hidden="true">
              <span className={`${styles.segment} ${styles.segmentActive}`} />
              <span className={`${styles.segment} ${styles.segmentActive}`} />
              <span className={`${styles.segment} ${styles.segmentActive}`} />
            </div>
          </div>

          <div className={styles.cards}>
            <PlaceForm>
              <div className={styles.formWrapper}>
                <FormSkill {...formProps} />
              </div>
            </PlaceForm>

            <PlaceForm className={styles.rightCard}>
              <img src={illustration} alt="Мольберт" className={styles.illustration} />
              <h2 className={styles.infoTitle}>Укажите, чем вы готовы поделиться</h2>

              <p className={styles.infoText}>
                Расскажите о своём навыке, чтобы другие участники могли предложить вам интересный
                обмен.
              </p>
            </PlaceForm>
          </div>
        </main>
      </div>
    </div>
  )
}
