import type { FormSkillValues } from '../../features/FormSkill'

export type { FormSkillValues }

export interface FormSkillProps {
  initialValues?: FormSkillValues
  onBack: () => void
  onSubmit: (values: FormSkillValues) => void
}
