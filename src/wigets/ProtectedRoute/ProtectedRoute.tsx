import { useEffect } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAppSelector } from '@/store/hooks.ts';
import { ROUTES } from '@/shared/lib/constants'

const REGISTRATION_DRAFT_KEY = 'skillswap_registration_draft'
const REGISTRATION_STEP2_KEY = 'skillswap_register_step2'

function isUserRegistered(): boolean {
  try {
    const authUser = localStorage.getItem('skillswap_auth_user')
    return !!authUser
  } catch {
    return false
  }
}

function hasRegistrationDraft(): boolean {
  try {
    const draft = localStorage.getItem(REGISTRATION_DRAFT_KEY)
    const step2 = localStorage.getItem(REGISTRATION_STEP2_KEY)
    return !!(draft || step2)
  } catch {
    return false
  }
}

interface ProtectedRouteProps {
  children: React.ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const navigate = useNavigate()
  const isAuth = useAppSelector((state) => state.user.isAuth)

  useEffect(() => {
    const isAlreadyRegistered = isUserRegistered()
    const hasDraft = hasRegistrationDraft()

    if (!isAlreadyRegistered && !hasDraft) {
      navigate(ROUTES.REGISTER, { replace: true })
    }
  }, [navigate])

  if (!isAuth) {
    const hasDraft = hasRegistrationDraft()
    if (hasDraft) {
      return <Navigate to={ROUTES.REGISTER_STEP_2} replace />
    }
    return <Navigate to={ROUTES.REGISTER} replace />
  }

  return <>{children}</>
}