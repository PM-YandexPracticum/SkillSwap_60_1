import { useState } from 'react'
import { Input } from '../../shared/ui/Input'
import { Button } from '../../shared/ui/Button'
import { useFormSkill } from '../../features/FormSkill'
import type { FormSkillProps } from './FormSkill.types'
import styles from './FormSkill.module.css'


export const FormSkill = ({ initialValues, onBack, onSubmit }: FormSkillProps) => {
  const {
    values,
    categories,
    subcategories,
    isFormValid,
    handleTitleChange,
    handleCategoryChange,
    handleSubcategoryChange,
    handleDescriptionChange,
    addImages,
    removeImage,
  } = useFormSkill(initialValues)

  const [isDragging, setIsDragging] = useState(false)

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
        onChange={handleTitleChange}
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
          {categories.map((category) => (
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
          onChange={(event) => handleDescriptionChange(event.target.value)}
          required
        />
      </label>

      <div
        className={`${styles.dropzone} ${isDragging ? styles.dragging : ''}`}
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setIsDragging(false)
          addImages(event.dataTransfer.files)
        }}
      >
        <p>Перетащите или выберите изображения навыка</p>

        <label className={styles.uploadLabel}>
          <img src="/images/svg/GalleryAdd.svg" alt="" aria-hidden="true" />
          Выбрать изображения
          <input
            className={styles.fileInput}
            type="file"
            accept="image/*"
            multiple
            onChange={(event) => {
              if (event.target.files) {
                addImages(event.target.files)
              }
              event.target.value = ''
            }}
          />
        </label>
      </div>

      {values.images.length > 0 && (
        <ul className={styles.fileList}>
          {values.images.map((image, index) => (
            <li className={styles.fileItem} key={`${image.name}-${index}`}>
              <span>{image.name}</span>
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => removeImage(index)}
                aria-label={`Удалить ${image.name}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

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
