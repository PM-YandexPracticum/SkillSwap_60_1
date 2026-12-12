import { Logo } from '@/shared/ui/Logo'
import { NavMenu } from '@/shared/ui/NavMenu/NavMenu';
import styles from './Header.module.css';
import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { useState } from 'react'
import MoonIcon from './moon.svg?react';
import { ROUTES } from '@/shared/lib/constants';

export const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Logo />
        <nav className={styles.navigation}>
          <NavMenu text={'О проекте'} to={ROUTES.HOME} />
          <NavMenu
            text={'Все навыки'}
            hasArrow
            isOpen={isSkillsOpen}
            onClick={() => setIsSkillsOpen((open) => !open)}
          />
        </nav>
        <Input
          value={searchQuery}
          onChange={setSearchQuery}
          type={'search'}
          placeholder={'Искать навык'}
        />
        <div className={styles.actionContainer}>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.actionButton}
              aria-label="Включить темную тему"
              onClick={() => {}}
            >
              <MoonIcon width={24} height={24} aria-hidden />
            </button>
          </div>
          <div className={styles.userGroup}>
            <Button variant={'secondary'} to={ROUTES.LOGIN}>
              Войти
            </Button>
            <Button to={ROUTES.REGISTER}>Зарегистрироваться</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
