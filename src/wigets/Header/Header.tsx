import Logo from '@/shared/ui/logo';
import { NavMenu } from '@/shared/ui/NavMenu/NavMenu';
import styles from './Header.module.css';
import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { type ReactNode, useEffect, useState } from 'react'
import MoonIcon from './moon.svg?react';
import CloseIcon from './crossIcon.svg?react';
import Notification from './notification.svg?react';
import LikeIcon from './likeIcon.svg?react';
import LogoutIcon from './logout.svg?react';
import { LOCAL_STORAGE_KEYS, ROUTES } from '@/shared/lib/constants';
import { useLocalStorage } from '@/shared/hooks/useLocalStorage';
import { Link, useLocation } from 'react-router-dom'
import { clsx } from 'clsx'

type Theme = 'light' | 'dark'
type HeaderProps = {
  skillsContent?: ReactNode
  user?: { name: string; avatarUrl?: string | null } | null;  // заглушка
}

export const Header = ({ skillsContent, user }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isUserOpen, setIsUserOpen] = useState(false)

  const [theme, setTheme] = useLocalStorage<Theme>(LOCAL_STORAGE_KEYS.THEME, 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme]);

  const { pathname } = useLocation();
  const isAuthPage = pathname === ROUTES.LOGIN || pathname === ROUTES.REGISTER;

  return (
    <>
      <header className={clsx(styles.header, { [styles.authHeader]: isAuthPage })}>
        <Logo />
        {!isAuthPage && (
          <>
            <nav className={styles.navigation}>
              <NavMenu text={'О проекте'} to={ROUTES.ABOUT} />
              <NavMenu
                text={'Все навыки'}
                hasArrow
                isOpen={isSkillsOpen}
                onClick={() => setIsSkillsOpen((open) => !open)}
              />
              {isSkillsOpen && skillsContent != null && (
                <div className={styles.leftPanel}>{skillsContent}</div>
              )}
            </nav>
            <Input
              value={searchQuery}
              onChange={setSearchQuery}
              type={'search'}
              placeholder={'Искать навык'}
            />
          </>
        )}
        {isAuthPage ? (
          <Button
            to={ROUTES.HOME}
            variant="ghost"
            icon={<CloseIcon width={24} height={24} aria-label={'Закрыть'} />}
            iconPosition="right"
          >
            Закрыть
          </Button>
        ) : (
          <div className={styles.actionContainer}>
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.actionButton}
                aria-label="Включить темную тему"
                onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              >
                <MoonIcon width={24} height={24} aria-hidden />
              </button>
              {user && (
                <>
                  <button
                    type="button"
                    className={styles.actionButton}
                    aria-label="Уведомления"
                    onClick={() => setIsNotificationsOpen((open) => !open)}
                  >
                    <Notification width={24} height={24} aria-hidden />
                  </button>
                  {isNotificationsOpen && (
                    // TODO: Добавить в Modal
                    <p className={styles.rightPanel}>Уведомления в разработке</p>
                  )}
                  <Link to={ROUTES.FAVORITES} aria-label="Избранное">
                    <LikeIcon width={24} height={24} aria-hidden />
                  </Link>
                </>
              )}
            </div>
            <div className={styles.userGroup}>
              {user ? (
                <>
                  <button
                    className={styles.userData}
                    type={'button'}
                    onClick={() => setIsUserOpen((open) => !open)}
                  >
                    {user.name}
                    {user.avatarUrl && (
                      <img
                        className={styles.avatar}
                        src={user.avatarUrl}
                        width={48}
                        height={48}
                        alt=""
                      />
                    )}
                  </button>
                  {isUserOpen && (
                    // TODO: Добавить в Modal
                    <div className={`${styles.rightPanel} ${styles.userPanel}`}>
                      <Link to={ROUTES.PROFILE}>Личный кабинет</Link>
                      <button className={styles.logoutButton} type={'button'} onClick={() => {}}>
                        Выйти из аккаунта
                        <LogoutIcon width={24} height={24} aria-hidden />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <Button variant={'secondary'} to={ROUTES.LOGIN}>
                    Войти
                  </Button>
                  <Button to={ROUTES.REGISTER}>Зарегистрироваться</Button>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  )
}
