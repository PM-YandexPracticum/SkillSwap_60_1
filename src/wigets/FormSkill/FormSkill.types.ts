export interface FormSkillValues {
  title: string
  category: string
  subcategory: string
  description: string
  images: File[]
}

export interface FormSkillProps {
  initialValues?: FormSkillValues
  onBack: () => void
  onSubmit: (values: FormSkillValues) => void
}
