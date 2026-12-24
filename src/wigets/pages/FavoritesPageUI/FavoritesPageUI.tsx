import { HeaderFooter } from '@/wigets/HeaderFooter'
import { Filter } from '@/wigets/Filter'
import { UserCardsContainer, type UserCardItem } from '@/wigets/UserCardsContainer'
import type { FilterParams } from '@/features/filter'
import { Button } from '@/shared/ui/Button'
import styles from './FavoritesPageUI.module.css'

export interface FavoritesPageUIProps {
  users: UserCardItem[]
  filters: FilterParams
  onFiltersChange: (filters: FilterParams) => void
  isAuth?: boolean
  userName?: string
  userAvatar?: string
  favoritesUrl?: string
}

export const FavoritesPageUI = ({
  users,
  filters,
  onFiltersChange,
  isAuth,
  userName,
  userAvatar,
  favoritesUrl,
}: FavoritesPageUIProps) => {
  return (
    <HeaderFooter
      isAuth={isAuth}
      userName={userName}
      userAvatar={userAvatar}
      favoritesUrl={favoritesUrl}
    >
      <div className={styles.content}>
        <div className={styles.filters}>
          <Filter filters={filters} onChange={onFiltersChange} />
        </div>
        <div className={styles.cardsList}>
          <UserCardsContainer title="Избранное" users={users} />
          {users.length === 0 && (
            <div className={styles.emptyContainer}>
              <p className={styles.emptyMessage}>В избранном пока никого нет</p>
              <Button variant="secondary" to="/" className={styles.emptyButton}>
                Вернуться в каталог
              </Button>
            </div>
          )}
        </div>
      </div>
    </HeaderFooter>
  )
}
