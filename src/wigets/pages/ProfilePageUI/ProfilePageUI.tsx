import { ProfileButtons } from '@/wigets/ProfileButtons';
import styles from './ProfilePageUI.module.css';
import { useState } from 'react';
import { ProfileFormData, ProfileInterface } from '@/wigets/ProfileInterface';
import type { User } from '@/shared/types';
import { CITIES } from '@/shared/lib/constants.ts';

type InfoFrameType =
  | 'requests'
  | 'exchanges'
  | 'favorites'
  | 'skills'
  | 'user'

interface ProfilePageUIProps {
  user: User
  onSave: (data: ProfileFormData) => void
}

export const ProfilePageUI = ({ user, onSave }: ProfilePageUIProps) => {
  const [infoFrame, setInfoFrame] = useState<InfoFrameType>('user');
  return (
    <div className={styles.container}>
      <aside className={styles.menu}>
        <ProfileButtons
          onRequestsClick={() => setInfoFrame('requests')}
          onExchangesClick={() => setInfoFrame('exchanges')}
          onFavoritesClick={() => setInfoFrame('favorites')}
          onSkillsClick={() => setInfoFrame('skills')}
          onProfileClick={() => setInfoFrame('user')}
        />
      </aside>
      <main className={styles.infoFrame}>
        {infoFrame === 'user' && (
          <ProfileInterface
            user={user}
            genderOptions={[
              { value: 'male', label: 'Мужской' },
              { value: 'female', label: 'Женский' },
            ]}
            cityOptions={[...CITIES]}
            onSave={onSave}
          />
        )}
      </main>
    </div>
  )
}
