import { useState } from 'react'
import { Button } from '@/shared/ui/Button'
import styles from './ProfileButtons.module.css'
import iconInbox from '../../shared/image/Applications.svg'
import iconExchange from '../../shared/image/MessageText.svg'
import iconHeart from '../../shared/image/LikeWhite.svg'
import iconBulb from '../../shared/image/LightBulbMini.svg'
import iconUser from '../../shared/image/User.svg'

interface ProfileMenuProps {
  onRequestsClick?: () => void
  onExchangesClick?: () => void
  onFavoritesClick?: () => void
  onSkillsClick?: () => void
  onProfileClick?: () => void
}

export const ProfileButtons = ({
  onRequestsClick,
  onExchangesClick,
  onFavoritesClick,
  onSkillsClick,
  onProfileClick,
}: ProfileMenuProps) => {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleClick = (id: string, callback?: () => void) => {
    setSelectedId(id)
    callback?.()
  }

  return (
    <nav className={styles.menu}>
      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconInbox} alt="Конверт" />}
        className={
          selectedId === 'requests'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('requests', onRequestsClick)}
      >
        Заявки
      </Button>

      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconExchange} alt="Сообщение" />}
        className={
          selectedId === 'exchanges'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('exchanges', onExchangesClick)}
      >
        Мои обмены
      </Button>

      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconHeart} alt="Сердце" />}
        className={
          selectedId === 'favorites'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('favorites', onFavoritesClick)}
      >
        Избранное
      </Button>

      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconBulb} className={styles.image} alt="Лампа" />}
        className={
          selectedId === 'skills'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('skills', onSkillsClick)}
      >
        Мои навыки
      </Button>

      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconUser} alt="Профиль" />}
        className={
          selectedId === 'profile'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('profile', onProfileClick)}
      >
        Личные данные
      </Button>
    </nav>
  )
}


