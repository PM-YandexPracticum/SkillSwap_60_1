import type { ReactNode } from 'react';
import { Header } from '@/wigets/Header';
import { Footer } from '@/wigets/Footer';
import { useAppSelector } from '@/store/hooks';
import { ROUTES } from '@/shared/lib/constants';
import styles from './HeaderFooter.module.css';

export interface HeaderFooterProps {
  children: ReactNode;
  isAuth?: boolean;
  userName?: string;
  userAvatar?: string;
  favoritesUrl?: string;
}

export const HeaderFooter = ({
  children,
  isAuth: isAuthProp,
  userName: userNameProp,
  userAvatar: userAvatarProp,
  favoritesUrl = ROUTES.FAVORITES,
}: HeaderFooterProps) => {
  const { isAuth: storeIsAuth, currentUser, authUser } = useAppSelector(
    (state) => state.user,
  );

  const isAuth = isAuthProp ?? storeIsAuth;
  const userName = userNameProp ?? currentUser?.name ?? authUser?.name ?? '';
  const userAvatar = userAvatarProp ?? currentUser?.avatarUrl ?? '';

  return (
    <div className={styles.wrapper}>
      <Header
        isAuth={isAuth}
        userName={userName}
        userAvatar={userAvatar}
        favoritesUrl={favoritesUrl}
      />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
};
