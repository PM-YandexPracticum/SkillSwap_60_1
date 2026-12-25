import { Logo } from '@/shared/ui/Logo'
import { NavMenu } from '@/shared/ui/NavMenu/NavMenu'
import styles from './Footer.module.css'

interface FooterProps {
  project?: string;
  allSkills?: string;
}

export const Footer = ({
  project = "/",
  allSkills = "/"
}: FooterProps) => {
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
              <NavMenu text="О проекте" to={project} />
            </li>
            <li>
              <NavMenu text="Все навыки" to={allSkills} />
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
