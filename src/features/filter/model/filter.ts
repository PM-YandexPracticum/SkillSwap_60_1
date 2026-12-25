import type { User, Skill, SkillType } from '@/shared/types'
import { SKILL_CATEGORIES } from '@/shared/lib/constants'
import type { FilterParams, FilterMode, FilterGender } from './types'

const GENDER_MAP: Record<FilterGender, User['gender']> = {
  Мужской: 'male',
  Женский: 'female',
}

const MODE_MAP: Record<Exclude<FilterMode, 'all'>, SkillType> = {
  wantToLearn: 'learn',
  canTeach: 'teach',
}

const LEARN_SUBCATEGORY_MAP = new Map<string, { id: string; name: string }>()
for (const category of SKILL_CATEGORIES) {
  for (const sub of category.subcategories) {
    LEARN_SUBCATEGORY_MAP.set(sub.name, sub)
  }
}

const matchesSkill = (skill: Skill, skillIds: string[]) => {
  if (skillIds.length === 0) return true

  const category = SKILL_CATEGORIES.find(
    (item) => item.name === skill.category || item.id === skill.category,
  )

  const subcategoryIds =
    category?.subcategories
      .filter((item) => skill.tags.includes(item.name) || skill.tags.includes(item.id))
      .map((item) => item.id) ?? []

  return skillIds.some(
    (id) => id === skill.id || id === category?.id || subcategoryIds.includes(id),
  )
}

const matchesLearn = (learnTitles: string[], skillIds: string[]) => {
  if (skillIds.length === 0) return true

  return learnTitles.some((title) => {
    const sub = LEARN_SUBCATEGORY_MAP.get(title)
    if (!sub) return false

    const category = SKILL_CATEGORIES.find((cat) =>
      cat.subcategories.some((s) => s.id === sub.id),
    )

    return skillIds.some(
      (id) => id === sub.id || id === category?.id,
    )
  })
}

export const filterUsers = (users: User[], skills: Skill[], filters: FilterParams): User[] => {
  return users.filter((user) => {
    const matchesGender = filters.gender === null || user.gender === GENDER_MAP[filters.gender]

    const matchesCity = filters.cityIds.length === 0 || filters.cityIds.includes(user.city)

    if (!matchesGender || !matchesCity) return false

    if (filters.mode === 'all' && filters.skillIds.length === 0) {
      return true
    }

    const matchesTeach = filters.mode === 'all' || filters.mode === 'canTeach'
      ? skills.some(
          (skill) =>
            skill.authorId === user.id &&
            skill.type === MODE_MAP.canTeach &&
            matchesSkill(skill, filters.skillIds),
        )
      : false

    const matchesLearnInterest = filters.mode === 'all' || filters.mode === 'wantToLearn'
      ? (user.learn?.length ?? 0) > 0 && matchesLearn(user.learn, filters.skillIds)
      : false

    return matchesTeach || matchesLearnInterest
  })
}
