import { Logo } from '@/shared/ui/Logo'
import { Button } from '@/shared/ui/Button'
import { ROUTES } from '@/shared/lib/constants'
import styles from './HeaderAuth.module.css'

export interface HeaderAuthProps {
  className?: string
}

const CloseIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#253017"
    strokeWidth="1.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M7 7l10 10" />
    <path d="M17 7L7 17" />
  </svg>
)

export const HeaderAuth = ({ className }: HeaderAuthProps) => {
  const headerClassName = [styles.header, className ?? ''].filter(Boolean).join(' ')

  return (
    <header className={headerClassName}>
      <Logo />

      <Button
        variant="ghost"
        to={ROUTES.HOME}
        icon={<CloseIcon />}
        iconPosition="right"
      >
        Закрыть
      </Button>
    </header>
  )
}
