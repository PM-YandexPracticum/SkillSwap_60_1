import { Filter } from '@/wigets/Filter/Filter'
import { Button } from '@/shared/ui/Button'
import {
  UserCardsContainer,
  type UserCardItem,
} from '@/wigets/UserCardsContainer/UserCardsContainer'
import type { FilterParams } from '@/features/filter'
import styles from './CatalogPageUI.module.css'

export interface ActiveFilter {
  id: string
  label: string
  onRemove: () => void
}

export interface CatalogResults {
  users: UserCardItem[]
  activeFilters?: ActiveFilter[]
  sortLabel?: string
  onSortClick?: () => void
}

export interface CatalogPageUIProps {
  popularUsers: UserCardItem[]
  newUsers: UserCardItem[]
  recommendedUsers: UserCardItem[]
  filters: FilterParams
  onFiltersChange: (filters: FilterParams) => void
  onShowAllPopular?: () => void
  onShowAllNew?: () => void
  results?: CatalogResults
  onCardClick?: (id: string) => void
}

export const CatalogPageUI = ({
  popularUsers,
  newUsers,
  recommendedUsers,
  filters,
  onFiltersChange,
  onShowAllPopular,
  onShowAllNew,
  results,
  onCardClick
}: CatalogPageUIProps) => {
  return (
    <div className={styles.catalog}>
      <div className={styles.sidebar}>
        <Filter filters={filters} onChange={onFiltersChange} />
      </div>

      <div className={styles.content}>
        {results ? (
          <>
            {Boolean(results.activeFilters?.length) && (
              <div className={styles.activeFilters}>
                {results.activeFilters?.map((filter) => (
                  <Button key={filter.id} variant="tag" onClick={filter.onRemove}>
                    {filter.label}
                  </Button>
                ))}
              </div>
            )}

            <UserCardsContainer
              title={`Подходящие предложения: ${results.users.length}`}
              users={results.users}
              onCardClick={onCardClick}
              button={{
                label: results.sortLabel ?? 'Сначала новые',
                onClick: results.onSortClick,
                icon: <span aria-hidden="true">↕</span>,
                iconPosition: 'left',
              }}
            />

            {results.users.length === 0 && <p>Подходящие предложения не найдены</p>}
          </>
        ) : (
          <>
            <UserCardsContainer
              title="Популярное"
              users={popularUsers}
              button={{
                label: 'Смотреть все',
                onClick: onShowAllPopular,
                icon: <span aria-hidden="true">›</span>,
                iconPosition: 'right',
              }}
            />

            <UserCardsContainer
              title="Новое"
              users={newUsers}
              button={{
                label: 'Смотреть все',
                onClick: onShowAllNew,
                icon: <span aria-hidden="true">›</span>,
                iconPosition: 'right',
              }}
            />

            <UserCardsContainer title="Рекомендуем" users={recommendedUsers} />
          </>
        )}
      </div>
    </div>
  )
}
