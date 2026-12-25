export {
  default as skillsReducer,
  getSkills,
  getSkillById,
  addSkillAsync
} from './model/skillSlice'
export type { SkillsState } from './model/skillSlice.ts'
export type { Skill, SkillType } from './model/types'
