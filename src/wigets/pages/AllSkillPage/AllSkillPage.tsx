import { HeaderFooter } from '@/wigets/HeaderFooter'
import type { SkillCategory } from '@/shared/lib/constants'
import styles from './AllSkillPage.module.css'

export interface SkillCategoriesUIProps {
  categories: readonly SkillCategory[]
  isAuth?: boolean
  userName?: string
  userAvatar?: string
  favoritesUrl?: string
}

const CATEGORY_ICONS: Record<string, { icon: string; bg: string }> = {
  'business-and-career': { icon: '💼', bg: '#F2E7D5' },
  'creativity-and-art': { icon: '🎨', bg: '#F3D9E7' },
  'foreign-languages': { icon: '🌍', bg: '#FEF3C7' },
  'education-and-development': { icon: '📖', bg: '#F3E8FF' },
  'home-and-coziness': { icon: '🏠', bg: '#FFEDD5' },
  'health-and-lifestyle': { icon: '🌿', bg: '#DCFCE7' },
}

export const AllSkillPage = ({
  categories,
  isAuth,
  userName,
  userAvatar,
  favoritesUrl,
}: SkillCategoriesUIProps) => {
  return (
    <HeaderFooter
      isAuth={isAuth}
      userName={userName}
      userAvatar={userAvatar}
      favoritesUrl={favoritesUrl}
    >
      <div className={styles.grid}>
        {categories.map((category) => (
          <div key={category.id} className={styles.category}>
            <div className={styles.header}>
              <span
                className={styles.icon}
                style={{ backgroundColor: CATEGORY_ICONS[category.id]?.bg }}
              >
                {CATEGORY_ICONS[category.id]?.icon}
              </span>
              <span className={styles.title}>{category.name}</span>
            </div>
            <ul className={styles.list}>
              {category.subcategories.map((sub) => (
                <li key={sub.id} className={styles.link}>
                  {sub.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </HeaderFooter>
  )
}



