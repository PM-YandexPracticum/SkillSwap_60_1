import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LoginForm } from '@/wigets/pages/LoginForm'
import { loginAsync } from '@/entities/user'
import { useAppDispatch } from '@/store/hooks'
import { ROUTES } from '@/shared/lib/constants'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const [error, setError] = useState<{
    message: string
    kind: 'credentials' | 'server'
  } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (data: { email: string; password: string }) => {
    if (isSubmitting) return

    setError(null)
    setIsSubmitting(true)

    try {
      await dispatch(loginAsync({ email: data.email, password: data.password })).unwrap()
      navigate(ROUTES.HOME, { replace: true })
    } catch {
      setError({
        message: 'Не удалось выполнить вход. Попробуйте ещё раз.',
        kind: 'server',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main>
      {error?.kind === 'server' && <p role="alert">{error.message}</p>}

      <LoginForm
        onSubmit={handleSubmit}
        welcomeTitle={error ? 'С возвращением в SkillSwap!' : 'Добро пожаловать в SkillSwap!'}
        welcomeText={
          error
            ? 'Обменивайтесь знаниями и навыками с другими людьми'
            : 'Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми'
        }
        showRegisterLink={Boolean(error)}
        showTitle={Boolean(error)}
        credentialsError={error?.kind === 'credentials' ? error.message : undefined}
        registerLink={<Link to={ROUTES.REGISTER}>Зарегистрироваться</Link>}
      />
    </main>
  )
}
