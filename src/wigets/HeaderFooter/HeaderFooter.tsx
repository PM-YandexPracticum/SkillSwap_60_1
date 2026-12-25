import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/wigets/Header';
import { Footer } from '@/wigets/Footer';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logoutAsync } from '@/entities/user';
import { ROUTES } from '@/shared/lib/constants';
import styles from './HeaderFooter.module.css';

export interface HeaderFooterProps {
  children: ReactNode;
  isAuth?: boolean;
  userName?: string;
  userAvatar?: string;
  favoritesUrl?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  isHeartActive?: boolean;
  onProfileClick?: () => void;
  onLogout?: () => void;
  mainClassName?: string;
  notification?: boolean;
}

export const HeaderFooter = ({
  children,
  searchValue,
  onSearchChange,
  isAuth: isAuthProp,
  userName: userNameProp,
  userAvatar: userAvatarProp,
  favoritesUrl = ROUTES.FAVORITES,
  isHeartActive = false,
  onProfileClick,
  onLogout,
  mainClassName,
  notification,
}: HeaderFooterProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuth: storeIsAuth, currentUser, authUser } = useAppSelector(
    (state) => state.user,
  );

  const isAuth = isAuthProp ?? storeIsAuth;
  const userName = userNameProp ?? currentUser?.name ?? authUser?.name ?? '';
  const userAvatar = userAvatarProp ?? currentUser?.avatarUrl ?? '';

  const handleProfileClick = () => {
    if (onProfileClick) {
      onProfileClick();
      return;
    }
    navigate(ROUTES.PROFILE);
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
      return;
    }
    dispatch(logoutAsync());
    navigate(ROUTES.HOME);
  };

  return (
    <div className={styles.wrapper}>
      <Header
        isAuth={isAuth}
        userName={userName}
        userAvatar={userAvatar}
        favoritesUrl={favoritesUrl}
        searchValue={searchValue}
        onSearchChange={onSearchChange}
        isHeartActive={isHeartActive}
        onProfileClick={handleProfileClick}
        onLogout={handleLogout}
        notification={notification}
      />
      <main className={`${styles.main} ${mainClassName ?? ''}`.trim()}>
        {children}
      </main>
      <Footer allSkills={ROUTES.ALL_SKILLS} />
    </div>
  );
};