import { useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent, DragEvent, FormEvent } from 'react'
import { Input } from '@/shared/ui/Input'
import { Button } from '@/shared/ui/Button'
import type { SkillCategory } from '@/shared/lib/constants'
import { DateBirthField } from './DateBirthField'
import styles from './FormUser.module.css'

export type GenderOption = 'Не указан' | 'Мужской' | 'Женский'

export interface FormUserValues {
    avatar: File | null
    avatarPreviewUrl: string | null
    name: string
    birthDate: string
    gender: GenderOption
    city: string
    categoryIds: string[]
    subcategoryIds: string[]
}

export interface FormUserProps {
    cities: readonly string[]
    categories: readonly SkillCategory[]
    initialValues?: Partial<FormUserValues>
    onBack?: () => void
    onSubmit: (values: FormUserValues) => void
    className?: string
}

const GENDER_OPTIONS: GenderOption[] = ['Не указан', 'Мужской', 'Женский']

const ChevronIcon = ({ open }: { open: boolean }) => (
    <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s ease' }}
        aria-hidden="true"
    >
        <path d="m6 9 6 6 6-6" />
    </svg>
)

const CheckIcon = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#253017" strokeWidth="2">
        <path d="M2.5 7.5 5.5 10.5 11.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

export const FormUser = ({
    cities,
    categories,
    initialValues,
    onBack,
    onSubmit,
    className,
}: FormUserProps) => {
    const [avatar, setAvatar] = useState<File | null>(initialValues?.avatar ?? null)
    const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | null>(
        initialValues?.avatarPreviewUrl ?? null
    )
    const [isDragging, setIsDragging] = useState(false)
    const [name, setName] = useState(initialValues?.name ?? '')
    const [birthDate, setBirthDate] = useState(initialValues?.birthDate ?? '')
    const [gender, setGender] = useState<GenderOption>(initialValues?.gender ?? 'Не указан')
    const [city, setCity] = useState(initialValues?.city ?? '')
    const [cityQuery, setCityQuery] = useState(initialValues?.city ?? '')
    const [categoryIds, setCategoryIds] = useState<string[]>(initialValues?.categoryIds ?? [])
    const [subcategoryIds, setSubcategoryIds] = useState<string[]>(
        initialValues?.subcategoryIds ?? []
    )
    const [openDropdown, setOpenDropdown] = useState<
        'gender' | 'city' | 'category' | 'subcategory' | null
    >(null)

    const fileInputRef = useRef<HTMLInputElement>(null)
    const formRef = useRef<HTMLFormElement>(null)

    useEffect(() => {
        const handleOutside = (event: MouseEvent) => {
            if (formRef.current && !formRef.current.contains(event.target as Node)) {
                setOpenDropdown(null)
            }
        }
        document.addEventListener('mousedown', handleOutside)
        return () => document.removeEventListener('mousedown', handleOutside)
    }, [])

    const applyAvatarFile = (file?: File) => {
        if (!file || !file.type.startsWith('image/')) return
        setAvatar(file)
        setAvatarPreviewUrl(URL.createObjectURL(file))
    }

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        applyAvatarFile(event.target.files?.[0])
    }

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault()
        setIsDragging(false)
        applyAvatarFile(event.dataTransfer.files?.[0])
    }

    const filteredCities = useMemo(() => {
        const query = cityQuery.trim().toLowerCase()
        if (!query) return cities
        return cities.filter((item) => item.toLowerCase().includes(query))
    }, [cities, cityQuery])

    const availableSubcategories = useMemo(() => {
        if (categoryIds.length === 0) return []
        return categories
            .filter((cat) => categoryIds.includes(cat.id))
            .flatMap((cat) => cat.subcategories)
    }, [categories, categoryIds])

    const toggleCategory = (id: string) => {
        setCategoryIds((prev) => {
            const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
            const validSubIds = new Set(
                categories
                    .filter((cat) => next.includes(cat.id))
                    .flatMap((cat) => cat.subcategories.map((sub) => sub.id))
            )
            setSubcategoryIds((subs) => subs.filter((subId) => validSubIds.has(subId)))
            return next
        })
    }

    const toggleSubcategory = (id: string) => {
        setSubcategoryIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        )
    }

    const selectedCategoryLabel = categories
        .filter((cat) => categoryIds.includes(cat.id))
        .map((cat) => cat.name)
        .join(', ')

    const selectedSubcategoryLabel = availableSubcategories
        .filter((sub) => subcategoryIds.includes(sub.id))
        .map((sub) => sub.name)
        .join(', ')

    const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        onSubmit({
            avatar,
            avatarPreviewUrl,
            name: name.trim(),
            birthDate,
            gender,
            city,
            categoryIds,
            subcategoryIds,
        })
    }

    return (
        <form
            ref={formRef}
            className={`${styles.form} ${className ?? ''}`}
            onSubmit={handleFormSubmit}
        >
            <div className={styles.avatarSection}>
                <div
                    role="button"
                    tabIndex={0}
                    aria-label="Загрузить аватар"
                    className={`${styles.avatarDropzone} ${isDragging ? styles.avatarDragging : ''}`}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            fileInputRef.current?.click()
                        }
                    }}
                    onDragOver={(e) => {
                        e.preventDefault()
                        setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                >
                    {avatarPreviewUrl ? (
                        <img src={avatarPreviewUrl} alt="Аватар пользователя" className={styles.avatarPreview} />
                    ) : (
                        <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
                            <circle cx="36" cy="36" r="27" stroke="#253017" strokeWidth="1.5" />
                            <circle cx="36" cy="28" r="9" stroke="#253017" strokeWidth="1.5" />
                            <path
                                d="M19 56c3.5-8 10-12 17-12s13.5 4 17 12"
                                stroke="#253017"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                            />
                            <circle cx="56" cy="56" r="10" fill="#abd27a" />
                            <path
                                d="M56 51.5v9M51.5 56h9"
                                stroke="#fff"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                            />
                        </svg>
                    )}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className={styles.hiddenInput}
                        onChange={handleFileChange}
                    />
                </div>
            </div>

            <Input label="Имя" placeholder="Введите ваше имя" value={name} onChange={setName} />

            <div className={styles.row}>
                <DateBirthField value={birthDate} onChange={setBirthDate} />

                <div className={styles.field}>
                    <span className={styles.label}>Пол</span>
                    <button
                        type="button"
                        className={`${styles.control} ${openDropdown === 'gender' ? styles.controlOpen : ''}`}
                        onClick={() => setOpenDropdown((prev) => (prev === 'gender' ? null : 'gender'))}
                    >
                        <span className={gender === 'Не указан' ? styles.placeholder : styles.valueText}>
                            {gender}
                        </span>
                        <span className={styles.iconRight}>
                            <ChevronIcon open={openDropdown === 'gender'} />
                        </span>
                    </button>

                    {openDropdown === 'gender' && (
                        <div className={styles.dropdown}>
                            {GENDER_OPTIONS.map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    className={`${styles.option} ${gender === option ? styles.optionSelected : ''}`}
                                    onClick={() => {
                                        setGender(option)
                                        setOpenDropdown(null)
                                    }}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.field}>
                <span className={styles.label}>Город</span>
                <div
                    className={`${styles.control} ${openDropdown === 'city' ? styles.controlOpen : ''}`}
                    onClick={() => setOpenDropdown('city')}
                >
                    <input
                        type="text"
                        className={styles.searchInput}
                        placeholder="Не указан"
                        value={cityQuery}
                        onFocus={() => setOpenDropdown('city')}
                        onChange={(e) => {
                            setCityQuery(e.target.value)
                            setCity(e.target.value)
                            setOpenDropdown('city')
                        }}
                    />
                    {cityQuery ? (
                        <button
                            type="button"
                            className={styles.clearBtn}
                            aria-label="Очистить город"
                            onClick={(e) => {
                                e.stopPropagation()
                                setCity('')
                                setCityQuery('')
                            }}
                        >
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            >
                                <path d="M5 5l10 10M15 5 5 15" strokeLinecap="round" />
                            </svg>
                        </button>
                    ) : (
                        <span className={styles.iconRight}>
                            <ChevronIcon open={openDropdown === 'city'} />
                        </span>
                    )}
                </div>

                {openDropdown === 'city' && (
                    <div className={styles.dropdown}>
                        {filteredCities.length > 0 ? (
                            filteredCities.map((cityItem) => (
                                <button
                                    key={cityItem}
                                    type="button"
                                    className={`${styles.option} ${city === cityItem ? styles.optionSelected : ''}`}
                                    onClick={() => {
                                        setCity(cityItem)
                                        setCityQuery(cityItem)
                                        setOpenDropdown(null)
                                    }}
                                >
                                    {cityItem}
                                </button>
                            ))
                        ) : (
                            <span className={styles.emptyOption}>Город не найден</span>
                        )}
                    </div>
                )}
            </div>

            <div className={styles.field}>
                <span className={styles.label}>Категория навыка, которому хотите научиться</span>
                <button
                    type="button"
                    className={`${styles.control} ${openDropdown === 'category' ? styles.controlOpen : ''}`}
                    onClick={() => setOpenDropdown((prev) => (prev === 'category' ? null : 'category'))}
                >
                    <span className={selectedCategoryLabel ? styles.valueText : styles.placeholder}>
                        {selectedCategoryLabel || 'Выберите категорию'}
                    </span>
                    <span className={styles.iconRight}>
                        <ChevronIcon open={openDropdown === 'category'} />
                    </span>
                </button>

                {openDropdown === 'category' && (
                    <div className={styles.dropdown}>
                        {categories.map((cat) => {
                            const checked = categoryIds.includes(cat.id)
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    className={styles.option}
                                    onClick={() => toggleCategory(cat.id)}
                                >
                                    <span className={`${styles.checkbox} ${checked ? styles.checkboxChecked : ''}`}>
                                        {checked && <CheckIcon />}
                                    </span>
                                    <span>{cat.name}</span>
                                </button>
                            )
                        })}
                    </div>
                )}
            </div>

            <div className={styles.field}>
                <span className={styles.label}>Подкатегория навыка, которому хотите научиться</span>
                <button
                    type="button"
                    disabled={categoryIds.length === 0}
                    className={[
                        styles.control,
                        openDropdown === 'subcategory' ? styles.controlOpen : '',
                        categoryIds.length === 0 ? styles.controlDisabled : '',
                    ]
                        .filter(Boolean)
                        .join(' ')}
                    onClick={() =>
                        setOpenDropdown((prev) => (prev === 'subcategory' ? null : 'subcategory'))
                    }
                >
                    <span className={selectedSubcategoryLabel ? styles.valueText : styles.placeholder}>
                        {selectedSubcategoryLabel || 'Выберите подкатегорию'}
                    </span>
                    <span className={styles.iconRight}>
                        <ChevronIcon open={openDropdown === 'subcategory'} />
                    </span>
                </button>

                {openDropdown === 'subcategory' && availableSubcategories.length > 0 && (
                    <div className={styles.dropdown}>
                        {availableSubcategories.map((sub) => {
                            const checked = subcategoryIds.includes(sub.id)
                            return (
                                <button
                                    key={sub.id}
                                    type="button"
                                    className={styles.option}
                                    onClick={() => toggleSubcategory(sub.id)}
                                >
                                    <span className={`${styles.checkbox} ${checked ? styles.checkboxChecked : ''}`}>
                                        {checked && <CheckIcon />}
                                    </span>
                                    <span>{sub.name}</span>
                                </button>
                            )
                        })}
                    </div>
                )}
            </div>

            <div className={styles.actions}>
                <Button variant="secondary" fullWidth onClick={onBack}>
                    Назад
                </Button>
                <Button type="submit" variant="primary" fullWidth>
                    Продолжить
                </Button>
            </div>
        </form>
    )
}

