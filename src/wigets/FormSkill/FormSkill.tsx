import { useState } from 'react'
import { Input } from '../../shared/ui/Input'
import { Button } from '../../shared/ui/Button'
import { SKILL_CATEGORIES } from '../../shared/lib/constants'
import type { FormSkillProps, FormSkillValues } from './FormSkill.types'
import styles from './FormSkill.module.css'

const DEFAULT_VALUES: FormSkillValues = {
  title: '',
  category: '',
  subcategory: '',
  description: '',
  images: [],
}

export const FormSkill = ({ initialValues, onBack, onSubmit }: FormSkillProps) => {
  const [values, setValues] = useState<FormSkillValues>(initialValues ?? DEFAULT_VALUES)
  const subcategories = values.category
    ? (SKILL_CATEGORIES.find((category) => category.id === values.category)?.subcategories ?? [])
    : SKILL_CATEGORIES.flatMap((category) => category.subcategories)

  const handleCategoryChange = (categoryId: string) => {
    setValues((prev) => ({
      ...prev,
      category: categoryId,
      subcategory: '',
    }))
  }

  const handleSubcategoryChange = (subcategoryId: string) => {
    const category = SKILL_CATEGORIES.find((item) =>
      item.subcategories.some((sub) => sub.id === subcategoryId),
    )

    setValues((prev) => ({
      ...prev,
      category: category?.id ?? prev.category,
      subcategory: subcategoryId,
    }))
  }
  const isFormValid = Boolean(
    values.title.trim() && values.category && values.subcategory && values.description.trim(),
  )
  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault()

        if (isFormValid) {
          onSubmit(values)
        }
      }}
    >
      <Input
        label="Название навыка"
        placeholder="Введите название вашего навыка"
        value={values.title}
        onChange={(title) => setValues((prev) => ({ ...prev, title }))}
      />

      <label className={styles.field}>
        Категория навыка
        <select
          className={styles.select}
          value={values.category}
          onChange={(event) => handleCategoryChange(event.target.value)}
          required
        >
          <option value="">Выберите категорию навыка</option>
          {SKILL_CATEGORIES.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        Подкатегория навыка
        <select
          className={styles.select}
          value={values.subcategory}
          onChange={(event) => handleSubcategoryChange(event.target.value)}
          required
        >
          <option value="">Выберите подкатегорию навыка</option>
          {subcategories.map((subcategory) => (
            <option key={subcategory.id} value={subcategory.id}>
              {subcategory.name}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        Описание
        <textarea
          className={styles.textarea}
          placeholder="Коротко опишите, чему можете научить"
          value={values.description}
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              description: event.target.value,
            }))
          }
          required
        />
      </label>

      <div className={styles.actions}>
        <Button variant="secondary" type="button" onClick={onBack} fullWidth>
          Назад
        </Button>

        <Button variant="primary" type="submit" disabled={!isFormValid} fullWidth>
          Продолжить
        </Button>
      </div>
    </form>
  )
}
