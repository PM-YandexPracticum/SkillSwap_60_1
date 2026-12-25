import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/shared/ui/Logo';
import { NavMenu } from '@/shared/ui/NavMenu/NavMenu';
import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { CircleImage } from '@/shared/ui/CircleImage/CircleImage';
import { Modal } from '@/shared/ui/Modal';
import { AllSkillsCategory } from '@/wigets/AllSkillsCategory';
import { ModalInteractions } from '@/wigets/ModalInteractions';
import { NotificationUI } from '@/wigets/NotificationUI';
import { Notification } from '@/shared/ui/Notification';
import { ROUTES } from '@/shared/lib/constants';
import MoonIcon from './moon.svg?react';
import BellIcon from '@/shared/image/Bell-in-Header.svg?react';
import HeartIcon from '@/wigets/UserCard/icons/heart.svg?react';
import HeartActiveIcon from '@/wigets/UserCard/icons/heart-active.svg?react';
import styles from './Header.module.css';

interface HeaderProps {
  isAuth?: boolean;
  userName?: string;
  userAvatar?: string;
  favoritesUrl?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  isHeartActive?: boolean;
  onProfileClick?: () => void;
  onLogout?: () => void;
  notification?: boolean;
}

export const Header = ({
  isAuth = false,
  userName = '',
  userAvatar = '',
  favoritesUrl = '/favorites',
  searchValue,
  onSearchChange,
  isHeartActive = false,
  onProfileClick,
  onLogout,
  notification,
}: HeaderProps) => {
  const [localSearch, setLocalSearch] = useState('');
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);

  const currentSearch = searchValue ?? localSearch;
  const handleSearchChange = onSearchChange ?? setLocalSearch;

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const handleProfileSelect = () => {
    setIsProfileOpen(false);
    onProfileClick?.();
  };

  const handleLogoutSelect = () => {
    setIsProfileOpen(false);
    onLogout?.();
  };
  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Logo />
        <nav className={styles.navigation}>
          <NavMenu text="О проекте" to={ROUTES.HOME} />
          <NavMenu
            text="Все навыки"
            hasArrow
            isOpen={isSkillsOpen}
            onClick={() => setIsSkillsOpen((open) => !open)}
          />
        </nav>
        <Input
          value={currentSearch}
          onChange={handleSearchChange}
          type={'search'}
          placeholder={'Искать навык'}
        />
        <div className={styles.actionContainer}>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.actionButton}
              aria-label="Включить темную тему"
              onClick={() => { }}
            >
              <MoonIcon width={24} height={24} aria-hidden />
            </button>
            {isAuth && (
              <>
                <button
                  type="button"
                  className={styles.actionButton}
                  aria-label="Уведомления"
                  onClick={() => setIsNotificationsOpen((open) => !open)}
                >
                  <BellIcon width={24} height={24} aria-hidden />
                </button>
                <Link
                  to={favoritesUrl}
                  className={styles.actionButton}
                  aria-label="Избранное"
                >
                  {isHeartActive ? (
                    <HeartActiveIcon width={24} height={24} aria-hidden />
                  ) : (
                    <HeartIcon width={24} height={24} aria-hidden />
                  )}
                </Link>
              </>
            )}
          </div>
          {isAuth ? (
            <button
              type="button"
              className={styles.userProfile}
              onClick={() => setIsProfileOpen((open) => !open)}
              aria-expanded={isProfileOpen}
            >
              <span className={styles.userName}>{userName}</span>
              <CircleImage src={userAvatar} alt={userName} size={48} />
            </button>
          ) : (
            <div className={styles.userGroup}>
              <Button variant={'secondary'} to={ROUTES.LOGIN}>
                Войти
              </Button>
              <Button to={ROUTES.REGISTER}>Зарегистрироваться</Button>
            </div>
          )}
        </div>
      </div>

      <Modal
        variant="popover"
        isOpen={isSkillsOpen}
        onClose={() => setIsSkillsOpen(false)}
        className={styles.skillsModal}
        bordered={true}
        backdropClassName={styles.skillsModalBackDrop}
      >
        <AllSkillsCategory />
      </Modal>

      <Modal
        variant="popover"
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        className={styles.profileModal}
        bordered={true}
        backdropClassName={styles.profileModalBackDrop}
      >
        <ModalInteractions
          onProfileClick={handleProfileSelect}
          onLogout={handleLogoutSelect}
        />
      </Modal>

      {/* <Modal
        variant="popover"
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        className={styles.profileModal}
        bordered={true}
        backdropClassName={styles.profileModalBackDrop}
      >
        <NotificationUI
          title=''
          subtitle=""
          date=""
          hasButton={true}
          buttonTo=''
          onButtonClick={()=>{}}
        />
      </Modal> */}
      {notification && (
        <Notification
          message="Заявка на обмен отправлена!"
          onClose={() => true}
          className={styles.notification}
        />
      )}
    </header>
  );
};
