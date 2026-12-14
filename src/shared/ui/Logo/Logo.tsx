import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants.ts'
import styles from './Logo.module.css'


export const Logo = () => {
  return (
    <Link to={ROUTES.HOME} className={styles.logo}>
      <img src="/images/svg/Logo.svg" alt="логотип" className={styles.icon} />
      <span className={styles.text}>SkillSwap</span>
    </Link>
  )
}

export default Logo
