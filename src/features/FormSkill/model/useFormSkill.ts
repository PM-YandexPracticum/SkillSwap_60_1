import { useState } from 'react'
import { SKILL_CATEGORIES } from '../../../shared/lib/constants'
import type { FormSkillValues } from './types'

const DEFAULT_VALUES: FormSkillValues = {
  title: '',
  category: '',
  subcategory: '',
  description: '',
  images: [],
}

export const useFormSkill = (initialValues?: FormSkillValues) => {
  const [values, setValues] = useState<FormSkillValues>(initialValues ?? DEFAULT_VALUES)

  const categories = SKILL_CATEGORIES

  const subcategories = values.category
    ? (categories.find((category) => category.id === values.category)?.subcategories ?? [])
    : categories.flatMap((category) => category.subcategories)

  const handleTitleChange = (title: string) => {
    setValues((prev) => ({ ...prev, title }))
  }

  const handleCategoryChange = (categoryId: string) => {
    setValues((prev) => ({
      ...prev,
      category: categoryId,
      subcategory: '',
    }))
  }

  const handleSubcategoryChange = (subcategoryId: string) => {
    const category = categories.find((item) =>
      item.subcategories.some((sub) => sub.id === subcategoryId),
    )

    setValues((prev) => ({
      ...prev,
      category: category?.id ?? prev.category,
      subcategory: subcategoryId,
    }))
  }

  const handleDescriptionChange = (description: string) => {
    setValues((prev) => ({ ...prev, description }))
  }

  const addImages = (files: FileList | File[]) => {
    const images = Array.from(files).filter((file) => file.type.startsWith('image/'))

    setValues((prev) => ({
      ...prev,
      images: [...prev.images, ...images],
    }))
  }

  const removeImage = (index: number) => {
    setValues((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const isFormValid = Boolean(
    values.title.trim() && values.category && values.subcategory && values.description.trim(),
  )

  return {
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
  }
}
