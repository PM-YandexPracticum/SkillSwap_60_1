import { Button } from '@/shared/ui/Button'
import { CircleImage } from '@/shared/ui/CircleImage'
import { Tag } from '@/shared/ui/Tag'
import { CATEGORY_TAG_COLORS } from '@/shared/lib/constants'
import styles from './UserCard.module.css'
import clockIcon from './icons/clock.svg'
import heartIcon from './icons/heart.svg'
import heartActiveIcon from './icons/heart-active.svg'

interface SkillTag {
  id: string
  title: string
  category: string
}
export type UserCardVariant = 'compact' | 'extended'

export interface UserCardProps {
  name: string
  city: string
  age: number
  avatarUrl: string
  teachingSkills: SkillTag[]
  learningSkills: SkillTag[]
  isFavorite: boolean
  isButtonDisabled?: boolean
  isExchangeRequested?: boolean
  onFavoriteClick: () => void
  onDetailsClick?: () => void
  variant?: UserCardVariant
  about?: string
  likesCount?: number
}

const formatAge = (age: number) => {
  const lastDigit = age % 10
  const lastTwoDigits = age % 100

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return `${age} лет`
  if (lastDigit === 1) return `${age} год`
  if (lastDigit >= 2 && lastDigit <= 4) return `${age} года`

  return `${age} лет`
}

const renderSkills = (skills: SkillTag[], title: string) => {
  const remainingCount = skills.length - 2

  return (
    <div className={styles.skills}>
      <h4>{title}</h4>
      <div className={styles.tags}>
        {skills.slice(0, 2).map((skill) => {
          const fallbackColors = { bg: '#E8ECF7', text: '#253017' }
          const colors =
            CATEGORY_TAG_COLORS[skill.category] ?? CATEGORY_TAG_COLORS.default ?? fallbackColors

          return (
            <Tag key={skill.id} bgColor={colors.bg} textColor={colors.text}>
              {skill.title}
            </Tag>
          )
        })}
        {remainingCount > 0 && (
          <Tag bgColor="#E8ECF7" textColor="#253017">
            +{remainingCount}
          </Tag>
        )}
      </div>
    </div>
  )
}

export const UserCard = ({
  name,
  city,
  age,
  avatarUrl,
  teachingSkills,
  learningSkills,
  isFavorite,
  likesCount = 0,
  isButtonDisabled = false,
  isExchangeRequested = false,
  onFavoriteClick,
  onDetailsClick,
  variant = 'compact',
  about,
}: UserCardProps) => {
  const isExtended = variant === 'extended'
  return (
    <article className={`${styles.card} ${isExtended ? styles.extended : ''}`}>
      <div className={styles.header}>
        <CircleImage src={avatarUrl} alt={name} size={100} />
        <div className={styles.userInfo}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.location}>
            {city}, {formatAge(age)}
          </p>
        </div>
        {!isExtended && (
          <button
            type="button"
            className={styles.favorite}
            onClick={onFavoriteClick}
            aria-pressed={isFavorite}
            aria-label="Избранное"
          >
            {likesCount > 0 && <span className={styles.likesCount}>{likesCount}</span>}
            <img src={isFavorite ? heartActiveIcon : heartIcon} alt="" width={24} height={24} />
          </button>
        )}
      </div>

      {isExtended && about && <p className={styles.about}>{about}</p>}

      {renderSkills(teachingSkills, isExtended ? 'Может научить' : 'Может научить:')}
      {renderSkills(learningSkills, isExtended ? 'Хочет научиться' : 'Хочет научиться:')}
      {!isExtended && (
        <Button
          variant={isExchangeRequested ? 'secondary' : 'primary'}
          fullWidth
          disabled={isButtonDisabled}
          onClick={onDetailsClick}
          className={`${styles.button} ${isExchangeRequested ? styles.exchangeRequested : ''}`}
          icon={
            isExchangeRequested ? <img src={clockIcon} alt="" width={24} height={24} /> : undefined
          }
          iconPosition="left"
        >
          {isExchangeRequested ? 'Обмен предложен' : 'Подробнее'}
        </Button>
      )}
    </article>
  )
}
