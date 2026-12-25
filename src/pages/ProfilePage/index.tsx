import { ProfilePageUI } from '@/wigets/pages/ProfilePageUI';
import { updateUserAsync } from '@/entities/user'
import { useAppDispatch, useAppSelector } from '@/store/hooks.ts';
import { ProfileFormData } from '@/wigets/ProfileInterface';
import NotFoundPage from '@/pages/NotFoundPage';

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.currentUser);

  const handleSave = (data: ProfileFormData) => {
    dispatch(updateUserAsync(data));
  };

  if (!user) {
    return <NotFoundPage code={500} />
  }

  return <ProfilePageUI user={user} onSave={handleSave} />
}
