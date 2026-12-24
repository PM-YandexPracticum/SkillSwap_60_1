import styles from './CreateSkillPage.module.css'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { SkillRegister } from '@/wigets/pages/SkillRegister/SkillRegister'
import type { FormSkillValues } from '@/wigets/FormSkill'
import type { FormUserValues } from '@/wigets/FormUser'
import { InfoSkill } from '@/wigets/InfoSkill/InfoSkill'
import { Modal } from '@/shared/ui/Modal/Modal'
import {
  ROUTES,
  SKILL_CATEGORIES,
  LOCAL_STORAGE_KEYS,
} from '@/shared/lib/constants'
import type { User, Skill, AuthUser } from '@/shared/types'
import { saveUser } from '@/api/users'
import { saveSkill } from '@/api/skills'
import { register } from '@/entities/user'
import { addSkill } from '@/entities/skill'

const STEP2_KEY = 'skillswap_register_step2'

const fileToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })

export default function CreateSkillPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [values, setValues] = useState<FormSkillValues>()
  const [images, setImages] = useState<string[]>([])
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [error, setError] = useState('')
  const isSubmitting = useRef(false)

  const category = SKILL_CATEGORIES.find(
    (item) => item.id === values?.category,
  )

  const subcategory = category?.subcategories.find(
    (item) => item.id === values?.subcategory,
  )

  const handleBack = () => {
    navigate(ROUTES.REGISTER_STEP_2)
  }

  const handleSubmit = async (formValues: FormSkillValues) => {
    setError('')

    try {
      const imageUrls = await Promise.all(
        formValues.images.map(fileToDataUrl),
      )

      setValues(formValues)
      setImages(imageUrls)
      setIsPreviewOpen(true)
    } catch {
      setError('Не удалось загрузить изображения')
    }
  }

  const handleConfirm = async () => {
    if (isSubmitting.current) return

    isSubmitting.current = true
    setError('')

    try {
      const credentials = JSON.parse(
        localStorage.getItem(
          LOCAL_STORAGE_KEYS.REGISTRATION_DRAFT,
        ) ?? 'null',
      ) as { email: string; password: string } | null

      const profile = JSON.parse(
        localStorage.getItem(STEP2_KEY) ?? 'null',
      ) as Omit<FormUserValues, 'avatar'> | null

      if (
        !credentials?.email ||
        !credentials.password ||
        !profile?.name ||
        !profile.birthDate ||
        !profile.city ||
        !values ||
        !category ||
        !subcategory
      ) {
        throw new Error(
          'Заполните данные всех этапов регистрации',
        )
      }

      if (
        profile.gender !== 'Мужской' &&
        profile.gender !== 'Женский'
      ) {
        throw new Error(
          'Вернитесь на второй этап и укажите пол',
        )
      }

      const userId = crypto.randomUUID()
      const skillId = crypto.randomUUID()
      const createdAt = new Date().toISOString()

      const learn = SKILL_CATEGORIES.flatMap(
        (item) => item.subcategories,
      )
        .filter((item) =>
          profile.subcategoryIds.includes(item.id),
        )
        .map((item) => item.name)

      const avatarUrl = profile.avatarPreviewUrl
      let avatar: string | null = null

      if (avatarUrl?.startsWith('data:')) {
        avatar = avatarUrl
      } else if (avatarUrl?.startsWith('blob:')) {
        const response = await fetch(avatarUrl)
        const blob = await response.blob()
        avatar = await fileToDataUrl(
          new File([blob], 'avatar', { type: blob.type }),
        )
      }

      const user: User = {
        id: userId,
        name: profile.name,
        email: credentials.email,
        password: credentials.password,
        gender:
          profile.gender === 'Мужской' ? 'male' : 'female',
        birthDate: profile.birthDate
          .split('.')
          .reverse()
          .join('-'),
        city: profile.city,
        about: '',
        avatarUrl: avatar,
        likesCount: 0,
        likedUserIds: [],
        learn,
        createdAt,
      }

      const skill: Skill = {
        id: skillId,
        title: values.title.trim(),
        description: values.description.trim(),
        category: category.name,
        tags: [subcategory.name],
        imageUrl: images,
        authorId: userId,
        type: 'teach',
        createdAt,
      }

      const authUser: AuthUser = {
        id: userId,
        name: user.name,
        email: user.email,
        token: crypto.randomUUID(),
      }

      const storageKeys = [
        'skillswap_created_users',
        'skillswap_created_skills',
        LOCAL_STORAGE_KEYS.AUTH_USER,
      ]

      const previousValues = storageKeys.map(
        (key) => localStorage.getItem(key),
      )

      try {
        saveUser(user)
        saveSkill(skill)

        dispatch(register({ authUser, profile: user }))
        dispatch(addSkill(skill))
      } catch (saveError) {
        storageKeys.forEach((key, index) => {
          const previous = previousValues[index]

          if (previous === null) {
            localStorage.removeItem(key)
          } else {
            localStorage.setItem(key, previous)
          }
        })

        throw saveError
      }

      localStorage.removeItem(
        LOCAL_STORAGE_KEYS.REGISTRATION_DRAFT,
      )
      localStorage.removeItem(STEP2_KEY)

      setIsPreviewOpen(false)
      navigate(ROUTES.SKILL.replace(':id', skillId), {
        replace: true,
        state: { skillCreated: true },
      })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Не удалось завершить регистрацию',
      )
    } finally {
      isSubmitting.current = false
    }
  }


  return (
    <>
      <SkillRegister
        initialValues={values}
        onBack={handleBack}
        onSubmit={handleSubmit}
      />

      {error && !isPreviewOpen && (
        <p role="alert">{error}</p>
      )}

      {values && (
        <Modal
          isOpen={isPreviewOpen}
          className={styles.previewModal}
          backdropClassName={styles.previewBackdrop}
          onClose={() => setIsPreviewOpen(false)}
        >
          <div className={styles.previewHeader}>
            <h2>Ваше предложение</h2>
            <p>
              Пожалуйста, проверьте и подтвердите правильность данных
            </p>
          </div>

          <InfoSkill
            title={values.title}
            categoryLabel={[
              category?.name,
              subcategory?.name,
            ].filter(Boolean).join(' / ')}
            description={values.description}
            images={images}
            mode="preview"
            onEdit={() => setIsPreviewOpen(false)}
            onSubmit={handleConfirm}
          />

          {error && (
            <div className={styles.previewError}>
              <p role="alert">{error}</p>
              <button
                type="button"
                className={styles.backLink}
                onClick={handleBack}
              >
                Вернуться на второй этап
              </button>
            </div>
          )}
        </Modal>
      )}

    </>
  )
}
