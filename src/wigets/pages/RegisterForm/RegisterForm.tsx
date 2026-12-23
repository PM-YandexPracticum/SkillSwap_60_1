import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants'
import { PlaceForm } from '@/shared/ui/PlaceForm'
import { AuthForm, type AuthFormProps } from '@/wigets/AuthForm'
import styles from './RegisterForm.module.css'
import { HeaderAuth } from '@/wigets/HeaderAuth'
import { Step } from '@/shared/ui/Step'
import { ImageForm } from '@/shared/ui/ImageForm'
import bulb from '@/shared/image/LightBulbBig.svg'

export interface RegisterFormProps extends AuthFormProps {
  className?: string
  passwordPlaceholder?: string
  passwordHelperText?: string
  submitText?: string
  bottomContent?: ReactNode

}

export const RegisterForm = ({
  className,
  passwordPlaceholder,
  passwordHelperText,
  submitText,
  bottomContent = (
    <p className={styles.loginPrompt}>
      Уже есть аккаунт? <Link to={ROUTES.LOGIN}>Войти</Link>
    </p>
  ),
  ...authFormProps
}: RegisterFormProps) => {
  const panelClassName = [styles.panel, className].filter(Boolean).join(' ')

  return (
    <div>
      <HeaderAuth />
      <div className={styles.main}>
        <Step step={1} />
        <div className={styles.container}>
          <PlaceForm className={panelClassName}>
            <AuthForm
              {...authFormProps}
              passwordPlaceholder={passwordPlaceholder}
              passwordHelperText={passwordHelperText}
              submitText={submitText}
              bottomContent={bottomContent}
            />
          </PlaceForm>
          <ImageForm
            image={bulb}
            title='Добро пожаловать в SkillSwap!'
            text='Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми'
          />
        </div>
      </div>
    </div>
  )
}
