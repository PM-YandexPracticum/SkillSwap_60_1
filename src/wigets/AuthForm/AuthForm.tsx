import { useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import googleIcon from './Google.svg'
import appleIcon from './Apple.svg'
import styles from './AuthForm.module.css'

export interface AuthFormProps {
  passwordPlaceholder?: string
  submitText?: string
  passwordHelperText?: string
  emailError?: string
  passwordError?: string
  credentialsError?: string
  bottomContent?: ReactNode
  onSubmit?: (data: { email: string; password: string }) => void
}

export const AuthForm = ({
  passwordPlaceholder = 'Введите пароль',
  submitText = 'Войти',
  passwordHelperText,
  emailError,
  passwordError,
  credentialsError,
  bottomContent,
  onSubmit,
}: AuthFormProps) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.({ email, password })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.socialButtons}>
        <Button
          type="button"
          variant="secondary"
          fullWidth
          icon={<img src={googleIcon} alt="" className={styles.socialIcon} />}
          onClick={() => {}}
        >
          Продолжить с Google
        </Button>

        <Button
          type="button"
          variant="secondary"
          fullWidth
          icon={<img src={appleIcon} alt="" className={styles.socialIcon} />}
          onClick={() => {}}
        >
          Продолжить с Apple
        </Button>
      </div>

      <div className={styles.divider}>
        <span className={styles.dividerText}>или</span>
      </div>

      <div className={styles.fields}>
        <Input
          type="email"
          name="email"
          label="Email"
          placeholder="Введите email"
          error={emailError}
          invalid={Boolean(credentialsError)}
          value={email}
          onChange={setEmail}
        />

        <Input
          type="password"
          name="password"
          label="Пароль"
          placeholder={passwordPlaceholder}
          helperText={passwordHelperText}
          error={credentialsError || passwordError}
          value={password}
          onChange={setPassword}
        />
      </div>

      <div className={styles.actions}>
        <Button type="submit" variant="primary" fullWidth>
          {submitText}
        </Button>

        {bottomContent && <div className={styles.bottomContent}>{bottomContent}</div>}
      </div>
    </form>
  )
}
