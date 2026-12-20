import { HeaderAuth } from '@/wigets/HeaderAuth'
import { AuthForm } from '@/wigets/AuthForm'
import { PlaceForm } from '@/shared/ui/PlaceForm'
import { ImageForm } from '@/shared/ui/ImageForm'
import { type ReactNode } from 'react'
import LightBulbBig from '@/shared/image/LightBulbBig.svg'
import styles from './LoginForm.module.css'

export interface LoginFormProps {
  onSubmit: (data: { email: string; password: string }) => void
  welcomeTitle: string
  welcomeText: string
  showRegisterLink: boolean
  showTitle: boolean
  registerLink?: ReactNode
  credentialsError?: string
}

export const LoginForm = ({
  onSubmit,
  welcomeTitle,
  welcomeText,
  showRegisterLink,
  showTitle,
  registerLink,
  credentialsError,
}: LoginFormProps) => {
  return (
    <div
      className={showTitle ? `${styles.container} ${styles.containerWithTitle}` : styles.container}
    >
      <HeaderAuth className={styles.header} />
      {showTitle && <h1 className={styles.title}>Вход</h1>}
      <div className={styles.cards}>
        <PlaceForm className={styles.card}>
          <AuthForm
            onSubmit={onSubmit}
            credentialsError={credentialsError}
            bottomContent={showRegisterLink ? registerLink : undefined}
          />
        </PlaceForm>
        <ImageForm image={LightBulbBig} title={welcomeTitle} text={welcomeText} />
      </div>
    </div>
  )
}
