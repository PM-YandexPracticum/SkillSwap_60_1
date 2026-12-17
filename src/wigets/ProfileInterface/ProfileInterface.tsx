import { Input } from '@/shared/ui/Input';
import { User } from '@/shared/types';
import { CircleImage } from '@/shared/ui/CircleImage';
import LogoIcon from '/public/images/svg/Logo.svg?url';
import styles from './ProfileInterface.module.css';
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/shared/ui/Button';
import GalleryEdit from '/public/images/svg/gallery-edit.svg?react';
import Option from '@/shared/ui/Option';
import { Calendar } from '@/shared/ui/Calendar';
import EditIcon from '/public/images/svg/edit.svg?react';

interface ProfileInterfaceProps {
  user: User
}

export const ProfileInterface = ({ user }: ProfileInterfaceProps) => {
  const userInfoState = {
    email: user.email,
    name: user.name,
    birthDate: user.birthDate,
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
  const [day, month, year] = formState.birthDate.split('.').map(Number);
  const birthDate = new Date(year, month - 1, day);
  const calendarDate =
    birthDate.toLocaleDateString('ru-RU') === formState.birthDate ? birthDate : undefined;

  const [isPasswordEditing, setIsPasswordEditing] = useState(false);

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const birthDateFieldRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isCalendarOpen) return;
    const closeIfOutside = (event: Event) => {
      if (event.target instanceof Node && !birthDateFieldRef.current?.contains(event.target)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeIfOutside);
    document.addEventListener('focusin', closeIfOutside);
    return () => {
      document.removeEventListener('pointerdown', closeIfOutside);
      document.removeEventListener('focusin', closeIfOutside);
    }
  }, [isCalendarOpen]);

  return (
    <form className={styles.userInfo}>
      <div className={styles.fields}>
        <div className={styles.authData}>
          <Input
            value={formState.email}
            onChange={handleFieldChange('email')}
            label="Почта"
            type="email"
          />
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
          <div
            ref={birthDateFieldRef}
            className={`${styles.fieldWrapper} ${styles.birthDateField}`}
            onFocus={() => setIsCalendarOpen(true)}
          >
            <Input
              value={formState.birthDate}
              onChange={handleFieldChange('birthDate')}
              label="Дата рождения"
            />
            {isCalendarOpen && (
              <div className={styles.calendarPopup}>
                <Calendar
                  key={calendarDate?.getTime() ?? 'empty'}
                  value={calendarDate}
                  onChange={(date) => {
                    if (date) {
                      handleFieldChange('birthDate')(date.toLocaleDateString('ru-RU'))
                    }
                    setIsCalendarOpen(false)
                  }}
                  onCancel={() => setIsCalendarOpen(false)}
                />
              </div>
            )}
          </div>
          <div className={styles.fieldWrapper}>
            <label>
              Пол
              <Option placeholder="Пол" options={['Женский', 'Мужской']} />
            </label>
          </div>
        </div>
        <div className={styles.fieldWrapper}>
          <label>
            Город
            <Option placeholder="Город" options={['Москва', 'Санкт-Петербург', 'и другие']} />
          </label>
        </div>
        <label className={styles.fieldWrapper}>
          О себе
          <div className={styles.aboutField}>
            <textarea
              className={styles.aboutTextarea}
              value={formState.about ?? ''}
              onChange={(event) => handleFieldChange('about')(event.currentTarget.value)}
            />
            <EditIcon className={styles.editIcon} width={24} height={24} aria-hidden />
          </div>
        </label>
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
