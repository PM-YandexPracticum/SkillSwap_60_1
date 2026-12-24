import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserRegisterUI } from '@/wigets/pages/UserRegisterUI'
import type { FormUserValues } from '@/wigets/FormUser'
import { CITIES, ROUTES, SKILL_CATEGORIES } from '@/shared/lib/constants'

const REGISTER_STEP2_KEY = 'skillswap_register_step2'

type StoredStep2Values = Omit<FormUserValues, 'avatar'>

const loadSavedValues = (): Partial<FormUserValues> | undefined => {
  const raw = localStorage.getItem(REGISTER_STEP2_KEY)
  if (!raw) return undefined
  try {
    return JSON.parse(raw) as StoredStep2Values
  } catch {
    return undefined
  }
}

export default function UserRegisterPage() {
  const navigate = useNavigate()
  const initialValues = useMemo(() => loadSavedValues(), [])

  const handleSubmit = (values: FormUserValues) => {
    const { avatar: _avatar, ...serializable } = values
    localStorage.setItem(REGISTER_STEP2_KEY, JSON.stringify(serializable))
  }

  return (
    <UserRegisterUI
      cities={CITIES}
  categories={SKILL_CATEGORIES}
  initialValues={initialValues}
  onClose={() => navigate(ROUTES.HOME)}
  onBack={() => {}}
  onSubmit={handleSubmit}
  />
)
}
