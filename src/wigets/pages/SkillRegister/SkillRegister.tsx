import { HeaderAuth } from '@/wigets/HeaderAuth'
import { ImageForm } from '@/shared/ui/ImageForm'
import { PlaceForm } from '@/shared/ui/PlaceForm'
import { Step } from '@/shared/ui/Step'
import { FormSkill, type FormSkillProps } from '@/wigets/FormSkill'
import styles from './SkillRegister.module.css'
import illustration from './assets/school-board.svg'

export type SkillRegisterProps = FormSkillProps

export const SkillRegister = (formProps: SkillRegisterProps) => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <HeaderAuth />

        <main className={styles.main}>
          <Step step={3} />
          <div className={styles.cards}>
            <PlaceForm>
              <div className={styles.formWrapper}>
                <FormSkill {...formProps} />
              </div>
            </PlaceForm>

            <ImageForm
              image={illustration}
              title="Укажите, чем вы готовы поделиться"
              text="Расскажите о своём навыке, чтобы другие участники могли предложить вам интересный обмен."
            />
          </div>
        </main>
      </div>
    </div>
  )
}
