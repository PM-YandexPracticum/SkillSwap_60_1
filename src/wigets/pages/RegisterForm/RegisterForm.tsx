import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants'
import { PlaceForm } from '@/shared/ui/PlaceForm'
import { AuthForm, type AuthFormProps } from '@/wigets/AuthForm'
import styles from './RegisterForm.module.css'

export interface RegisterFormProps extends AuthFormProps {
  className?: string
}

export const RegisterForm = ({
  className,
  passwordPlaceholder = 'Придумайте надёжный пароль',
  passwordHelperText = 'Пароль должен содержать не менее 8 знаков',
  submitText = 'Далее',
  bottomContent = (
    <p className={styles.loginPrompt}>
      Уже есть аккаунт? <Link to={ROUTES.LOGIN}>Войти</Link>
    </p>
  ),
  ...authFormProps
}: RegisterFormProps) => {
  const panelClassName = [styles.panel, className].filter(Boolean).join(' ')

  return (
    <PlaceForm className={panelClassName}>
      <AuthForm
        {...authFormProps}
        passwordPlaceholder={passwordPlaceholder}
        passwordHelperText={passwordHelperText}
        submitText={submitText}
        bottomContent={bottomContent}
      />
    </PlaceForm>
  )
}
