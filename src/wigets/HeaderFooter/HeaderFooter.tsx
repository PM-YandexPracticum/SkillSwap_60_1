import type { ReactNode } from 'react';
import { Header } from '@/wigets/Header';
import { Footer } from '@/wigets/Footer';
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
  isAuth,
  userName,
  userAvatar,
  favoritesUrl,
}: HeaderFooterProps) => {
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
