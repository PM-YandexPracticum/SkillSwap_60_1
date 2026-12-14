import { Button } from '@/shared/ui/Button'
import styles from './ModalInteractions.module.css'
import icon from '../../shared/image/Logout.svg';



interface ModalInteractionsProps {
  onProfileClick?: () => void
  onLogout?: () => void
}

export const ModalInteractions = ({ onProfileClick, onLogout }:ModalInteractionsProps) => {
    return (
        <div className={styles.menu}>
          <Button
            variant="ghost"
            fullWidth
            className={styles.menuItem}
            onClick={onProfileClick}
          >
            Личный кабинет
          </Button>

          <Button
            variant="ghost"
            fullWidth
            icon={<img src={icon} alt="Выход" />}
            iconPosition="right"
            className={styles.menuItem}
            onClick={onLogout}
          >
            Выйти из аккаунта
          </Button>
        </div>
    )
}

