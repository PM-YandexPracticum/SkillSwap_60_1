import { type ReactNode } from 'react'
import { Button } from '@/shared/ui/Button'
import { UserCard, type UserCardProps } from '../UserCard/UserCard'
import styles from './UserCardsContainer.module.css'

export type UserCardItem = UserCardProps & { id: string }

export interface UserCardsContainerProps {
  title: string
  users: UserCardItem[]
  className?: string
  onCardClick?: (id: string) => void
  button?: {
    label: string
    onClick?: () => void
    icon?: ReactNode
    iconPosition?: 'left' | 'right'
  }
}

export const UserCardsContainer = ({
  title,
  users,
  className,
  onCardClick,
  button,
}: UserCardsContainerProps) => {
  return (
    <section className={className}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {button && (
          <Button
            variant="neutral"
            onClick={button.onClick}
            className={styles.headerButton}
            icon={button.icon}
            iconPosition={button.iconPosition}
          >
            {button.label}
          </Button>
        )}
      </div>
      <div className={styles.cardsContainer}>
        {users.map(({ id, onDetailsClick, ...cardProps }) => (
          <UserCard
            key={id}
            {...cardProps}
            onDetailsClick={() => {
              onDetailsClick?.()
              onCardClick?.(id)
            }}
          />
        ))}
      </div>
    </section>
  )
}