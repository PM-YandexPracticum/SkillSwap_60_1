import { Logo } from '@/shared/ui/logo/logo' // или '@/shared/ui/logo', если есть index.ts
import { NavMenu } from '@/shared/ui/NavMenu/NavMenu'
import { ROUTES } from '@/shared/lib/constants'
import styles from './Footer.module.css'

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.leftColumn}>
          <Logo />
          <p className={styles.copyright}>SkillSwap — 2026</p>
        </div>

        <nav className={styles.navColumns} aria-label="Навигация в подвале">
          <ul className={styles.column}>
            <li>
              <NavMenu text="О проекте" to={ROUTES.HOME} />
            </li>
            <li>
              <NavMenu text="Все навыки" to={ROUTES.HOME} />
            </li>
          </ul>

          <ul className={styles.column}>
            <li>
              <NavMenu text="Контакты" to="#" />
            </li>
            <li>
              <NavMenu text="Блог" to="#" />
            </li>
          </ul>

          <ul className={styles.column}>
            <li>
              <NavMenu text="Политика конфиденциальности" to="#" />
            </li>
            <li>
              <NavMenu text="Пользовательское соглашение" to="#" />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
