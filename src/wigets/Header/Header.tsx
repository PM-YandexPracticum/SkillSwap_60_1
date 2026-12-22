import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/shared/ui/Logo';
import { NavMenu } from '@/shared/ui/NavMenu/NavMenu';
import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { CircleImage } from '@/shared/ui/CircleImage/CircleImage';
import { Modal } from '@/shared/ui/Modal';
import { CategoryList } from '@/shared/ui/CategoryList';
import { ROUTES, SKILL_CATEGORIES } from '@/shared/lib/constants';
import MoonIcon from './moon.svg?react';
import BellIcon from '@/shared/image/Bell-in-Header.svg?react';
import HeartIcon from '@/wigets/UserCard/icons/heart.svg?react';
import HeartActiveIcon from '@/wigets/UserCard/icons/heart-active.svg?react';
import styles from './Header.module.css';

const CATEGORY_ICONS: Record<string, string> = {
  'business-and-career': '/images/svg/busines.svg',
  'creativity-and-art': '/images/svg/art.svg',
  'foreign-languages': '/images/svg/foreign.svg',
  'education-and-development': '/images/svg/education.svg',
  'home-and-coziness': '/images/svg/home.svg',
  'health-and-lifestyle': '/images/svg/health.svg',
};

interface HeaderProps {
  isAuth?: boolean;
  userName?: string;
  userAvatar?: string;
  favoritesUrl?: string;
  isHeartActive?: boolean;
}

export const Header = ({
  isAuth = false,
  userName = '',
  userAvatar = '',
  favoritesUrl = '/favorites',
  isHeartActive = false,
}: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);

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
          value={searchQuery}
          onChange={setSearchQuery}
          type="search"
          placeholder="Искать навык"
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
                  onClick={() => { }}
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
            <div className={styles.userProfile}>
              <span className={styles.userName}>{userName}</span>
              <CircleImage src={userAvatar} alt={userName} size={48} />
            </div>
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
      >
        <div className={styles.categoriesGrid}>
          {SKILL_CATEGORIES.map((category) => (
            <CategoryList
              key={category.id}
              iconSrc={CATEGORY_ICONS[category.id] ?? ''}
              title={category.name}
              subcategories={category.subcategories.map((sub) => sub.name)}
            />
          ))}
        </div>
      </Modal>
    </header>
  );
};
