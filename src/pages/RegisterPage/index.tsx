import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RegisterForm } from '@/wigets/pages/RegisterForm'
import { fetchUsers } from '@/api/users'
import { LOCAL_STORAGE_KEYS, ROUTES } from '@/shared/lib/constants'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [serverError, setServerError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (data: {
    email: string
    password: string
  }) => {
    if (isSubmitting) return

    setEmailError('')
    setPasswordError('')
    setServerError('')

    const email = data.email.trim().toLowerCase()
    const password = data.password

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    const isPasswordValid = password.length >= 8

    if (!isEmailValid) {
      setEmailError('Введите корректный email')
    }

    if (!isPasswordValid) {
      setPasswordError('Пароль должен содержать не менее 8 знаков')
    }

    if (!isEmailValid || !isPasswordValid) return

    setIsSubmitting(true)

    try {
      const users = await fetchUsers()

      const emailExists = users.some(
        (user) => user.email.trim().toLowerCase() === email,
      )

      if (emailExists) {
        setEmailError('Email уже используется')
        return
      }

      // Временное хранение данных для учебной mock-регистрации
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.REGISTRATION_DRAFT,
        JSON.stringify({ email, password }),
      )
      navigate(ROUTES.REGISTER_STEP_2)
    } catch {
      setServerError('Не удалось сохранить данные. Попробуйте ещё раз')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main>
      <RegisterForm
        onSubmit={handleSubmit}
        emailError={emailError}
        passwordError={passwordError}
        submitText={isSubmitting ? 'Проверка...' : 'Далее'}
      />

      {serverError && <p role="alert">{serverError}</p>}
    </main>
  )
}
