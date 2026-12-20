import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LoginForm } from '@/wigets/pages/LoginForm'
import { fetchUsers } from '@/api/users'
import { login, fetchUser } from '@/entities/user'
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
      const users = await fetchUsers()

      const user = users.find(
        (item) =>
          item.email.toLowerCase() === data.email.trim().toLowerCase() &&
          item.password === data.password,
      )

      if (!user) {
        setError({
          message:
            'Email или пароль введён неверно. Пожалуйста, проверьте правильность введённых данных',
          kind: 'credentials',
        })
        return
      }

      await dispatch(fetchUser(user.id)).unwrap()

      dispatch(
        login({
          id: user.id,
          name: user.name,
          email: user.email,
          token: `mock_token_${user.id}`,
        }),
      )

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
