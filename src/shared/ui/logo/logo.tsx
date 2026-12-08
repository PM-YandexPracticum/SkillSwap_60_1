import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants.ts'
import logoIcon from "@/shared/ui/logo/SkillSwapLogo.svg"
import styles from './logo.module.css'


export const Logo = () => {
  return (
    <Link to={ROUTES.HOME} className={styles.logo}>
      <img src={logoIcon} alt="логотип" className={styles.icon} />
      <span className={styles.text}>SkillSwap</span>
    </Link>
  )
}

export default Logo
