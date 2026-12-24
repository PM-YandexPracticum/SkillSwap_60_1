import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserRegisterUI } from '@/wigets/pages/UserRegisterUI'
import type { FormUserValues } from '@/wigets/FormUser'
import { CITIES, ROUTES, SKILL_CATEGORIES } from '@/shared/lib/constants'

const REGISTER_STEP2_KEY = 'skillswap_register_step2'

type StoredStep2Values = Omit<FormUserValues, 'avatar'>

const loadSavedValues = (): Partial<FormUserValues> | undefined => {
  try {
    const raw = localStorage.getItem(REGISTER_STEP2_KEY)
    return raw ? JSON.parse(raw) as StoredStep2Values : undefined
  } catch {
    return undefined
  }
}

const fileToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })

export default function UserRegisterPage() {
  const navigate = useNavigate()
  const initialValues = useMemo(() => loadSavedValues(), [])
  const [error, setError] = useState('')

  const handleSubmit = async (values: FormUserValues) => {
    setError('')

    if (!values.name.trim() || !values.birthDate || !values.city) {
      setError('Заполните имя, дату рождения и город')
      return
    }

    if (values.gender === 'Не указан') {
      setError('Пожалуйста, укажите пол')
      return
    }

    try {
      const { avatar, ...serializable } = values

      const avatarPreviewUrl = avatar
        ? await fileToDataUrl(avatar)
        : serializable.avatarPreviewUrl

      localStorage.setItem(
        REGISTER_STEP2_KEY,
        JSON.stringify({ ...serializable, avatarPreviewUrl }),
      )

      navigate(ROUTES.REGISTER_STEP_3)
    } catch {
      setError('Не удалось сохранить данные профиля')
    }
  }

  return (
    <>
      {error && (
        <p role="alert" style={{ textAlign: 'center', color: '#b42318' }}>
          {error}
        </p>
      )}

      <UserRegisterUI
        cities={CITIES}
        categories={SKILL_CATEGORIES}
        initialValues={initialValues}
        onClose={() => navigate(ROUTES.HOME)}
        onBack={() => navigate(ROUTES.REGISTER)}
        onSubmit={handleSubmit}
      />
    </>
  )
}
