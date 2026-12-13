import { Input } from '@/shared/ui/Input';
import { User } from '@/shared/types';
import { CircleImage } from '@/shared/ui/CircleImage';
import LogoIcon from '@/shared/ui/Logo/SkillSwapLogo.svg?url';
import styles from './ProfileInterface.module.css';
import { useState } from 'react';
import { Button } from '@/shared/ui/Button';
import GalleryEdit from './gallery-edit.svg?react';

type Gender = 'male' | 'female';
const genderLabels: Record<Gender, string> = {
  male: 'Мужчина',
  female: 'Женщина',
}
type UserProfile = User & {
  birthdate: string;
  gender: Gender;
  city: string;
  about: string | null;
};
interface ProfileInterfaceProps {
  user: UserProfile
}

export const ProfileInterface = ({ user }: ProfileInterfaceProps) => {
  const userInfoState = {
    email: user.email,
    name: user.name,
    birthdate: user.birthdate,
    gender: user.gender,
    city: user.city,
    about: user.about,
  }
  type userInfoStateType = typeof userInfoState;
  const [formState, setFormState] = useState<userInfoStateType>(userInfoState);
  const handleFieldChange =
    <K extends keyof userInfoStateType>(field: K) =>
    (value: userInfoStateType[K]): void => {
      setFormState((prevState) => ({ ...prevState, [field]: value }))
    };

  const [isPasswordEditing, setIsPasswordEditing] = useState(false);

  return (
    <form className={styles.userInfo}>
      <div className={styles.fields}>
        <div className={styles.authData}>
          <Input value={formState.email} onChange={handleFieldChange('email')} label="Почта" type="email" />
          <button
            className={styles.changePasswordButton}
            type="button"
            onClick={() => setIsPasswordEditing(() => true)}
          >
            Изменить пароль
          </button>
          {isPasswordEditing && (
            <>
              <Input value={''} onChange={() => {}} type="password" label="Новый пароль" />
              <div className={styles.fieldsInRow}>
                <Button
                  variant="secondary"
                  onClick={() => setIsPasswordEditing(() => false)}
                  fullWidth
                >
                  Отменить
                </Button>
                <Button fullWidth>Подтвердить</Button>
              </div>
            </>
          )}
        </div>
        <Input value={formState.name} onChange={handleFieldChange('name')} label="Имя" />
        <div className={styles.fieldsInRow}>
          <Input value={formState.birthdate} onChange={handleFieldChange('birthdate')} label="Дата рождения" />
          <Input value={genderLabels[formState.gender]} onChange={() => {}} label="Пол" />
        </div>
        <Input value={formState.city} onChange={handleFieldChange('city')} label="Город" />
        <Input value={formState.about || ''} onChange={handleFieldChange('about')} label="О себе" />
        <Button type="submit">Сохранить</Button>
      </div>
      <div className={styles.avatar}>
        <CircleImage src={user.avatarUrl || LogoIcon} alt="Аватар пользователя" size={244} />
        <button type="button" className={styles.galleryEditWrapper}>
          <GalleryEdit width={24} height={24} aria-label="Изменить аватар" />
        </button>
      </div>
    </form>
  )
}
