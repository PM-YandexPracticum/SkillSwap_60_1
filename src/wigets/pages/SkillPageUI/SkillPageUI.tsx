import { UserCard, type UserCardProps } from '@/wigets/UserCard'
import { InfoSkill, type InfoSkillProps } from '@/wigets/InfoSkill'
import styles from './SkillPageUI.module.css'

export interface SimilarOfferItem extends Omit<UserCardProps, 'variant'> {
  id: string
}

export interface SkillPageUIProps {
  author: Omit<UserCardProps, 'variant'>
  skill: Omit<InfoSkillProps, 'mode'>
  similarOffers: SimilarOfferItem[]
  isFavorite?: boolean
  onToggleFavorite?: () => void
  onShare?: () => void
  onMoreClick?: () => void
}

export const SkillPageUI = ({
  author,
  skill,
  similarOffers,
  isFavorite = false,
  onToggleFavorite,
  onShare,
  onMoreClick,
}: SkillPageUIProps) => {
  return (
    <div className={styles.page}>
      <section className={styles.mainSection}>
        <div className={styles.authorColumn}>
          <UserCard {...author} variant="extended" />
        </div>

        <div className={styles.skillColumn}>
          <div className={styles.topActions}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill={isFavorite ? '#253017' : 'none'}
                stroke="#253017"
                strokeWidth="1.5"
              >
                <path d="M12 20.5s-7.5-4.7-9.3-9C1.3 8.1 3.6 4.5 7.2 4.5c2 0 3.6 1 4.8 2.6 1.2-1.6 2.8-2.6 4.8-2.6 3.6 0 5.9 3.6 4.5 7-1.8 4.3-9.3 9-9.3 9Z" />
              </svg>
            </button>

            <button
              type="button"
              className={styles.iconButton}
              onClick={onShare}
              aria-label="Поделиться"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#253017"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="18" cy="5" r="2.5" />
                <circle cx="6" cy="12" r="2.5" />
                <circle cx="18" cy="19" r="2.5" />
                <path d="m8.2 10.7 7.6-4.4M8.2 13.3l7.6 4.4" />
              </svg>
            </button>

            <button
              type="button"
              className={styles.iconButton}
              onClick={onMoreClick}
              aria-label="Дополнительные действия"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#253017">
                <circle cx="5" cy="12" r="1.75" />
                <circle cx="12" cy="12" r="1.75" />
                <circle cx="19" cy="12" r="1.75" />
              </svg>
            </button>
          </div>

          <InfoSkill {...skill} mode="view" />
        </div>
      </section>

      <section className={styles.similarSection}>
        <h2 className={styles.similarTitle}>Похожие предложения</h2>
        <div className={styles.similarGrid}>
          {similarOffers.map(({ id, ...offerProps }) => (
            <UserCard key={id} {...offerProps} variant="compact" />
          ))}
        </div>
      </section>
    </div>
  )
}
