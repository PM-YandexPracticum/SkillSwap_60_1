import { ProfilePageUI } from '@/wigets/pages/ProfilePageUI';
import { updateUser } from '@/entities/user';
import { useAppDispatch, useAppSelector } from '@/store/hooks.ts';
import { ProfileFormData } from '@/wigets/ProfileInterface';
import styles from './ProfilePage.module.css';
import NotFoundPage from '@/pages/NotFoundPage';

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.currentUser);

  const handleSave = (data: ProfileFormData) => {
    dispatch(updateUser(data));
  };

  if (!user) {
    return <NotFoundPage code={500} />
  }

  return (
    <div className={styles.content}>
      <ProfilePageUI user={user} onSave={handleSave} />
    </div>
  )
}
