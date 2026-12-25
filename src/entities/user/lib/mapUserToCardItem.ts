import { SKILL_CATEGORIES } from '@/shared/lib/constants'
import type { Skill, User } from '@/shared/types'
import type { UserCardItem } from '@/wigets/UserCardsContainer/UserCardsContainer'

export interface CardSkillTag {
  id: string
  title: string
  category: string
}

export interface UserSkillsIndex {
  skillsByAuthor: Map<string, { teach: CardSkillTag[]; learn: CardSkillTag[] }>
  skillToUserId: Map<string, string>
}

const CATEGORY_KEY_MAP = new Map<string, string>(
  SKILL_CATEGORIES.flatMap((category) => [
    [category.id, category.id],
    [category.name, category.id],
    ...category.subcategories.map((sub) => [sub.id, category.id] as const),
    ...category.subcategories.map((sub) => [sub.name, category.id] as const),
  ]),
)

const LEARN_CATEGORY_MAP = new Map<string, string>(
  SKILL_CATEGORIES.flatMap((category) =>
    category.subcategories.map((sub) => [sub.name, category.id] as const),
  ),
)

export function getAge(birthDate?: string): number {
  if (!birthDate) return 0
  const date = new Date(birthDate)
  if (Number.isNaN(date.getTime())) return 0

  const today = new Date()
  let age = today.getFullYear() - date.getFullYear()
  const monthDiff = today.getMonth() - date.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) {
    age -= 1
  }
  return age
}

export function buildUserSkillsIndex(users: User[], skills: Skill[]): UserSkillsIndex {
  const skillsByAuthor = new Map<string, { teach: CardSkillTag[]; learn: CardSkillTag[] }>()
  const skillToUserId = new Map<string, string>()
  const usersById = new Map(users.map((user) => [user.id, user]))
  const addedLearnByUser = new Map<string, Set<string>>()

  for (const skill of skills) {
    skillToUserId.set(skill.id, skill.authorId)
    const bucket = skillsByAuthor.get(skill.authorId) ?? { teach: [], learn: [] }

    if (skill.type === 'teach') {
      bucket.teach.push({
        id: skill.id,
        title: skill.title,
        category: CATEGORY_KEY_MAP.get(skill.category) ?? 'default',
      })
    }

    const author = usersById.get(skill.authorId)
    if (author?.learn?.length) {
      const seen = addedLearnByUser.get(author.id) ?? new Set<string>()
      for (const title of author.learn) {
        if (seen.has(title)) continue
        seen.add(title)
        bucket.learn.push({
          id: `learn-${author.id}-${title}`,
          title,
          category: LEARN_CATEGORY_MAP.get(title) ?? 'default',
        })
      }
      addedLearnByUser.set(author.id, seen)
    }

    skillsByAuthor.set(skill.authorId, bucket)
  }

  return { skillsByAuthor, skillToUserId }
}

interface MapUserToCardItemParams {
  user: User
  skillsByAuthor: UserSkillsIndex['skillsByAuthor']
  isFavorite: boolean
  isExchangeRequested: boolean
  onFavoriteClick: () => void
  onDetailsClick: (primarySkillId: string) => void
}

export function mapUserToCardItem({
  user,
  skillsByAuthor,
  isFavorite,
  isExchangeRequested,
  onFavoriteClick,
  onDetailsClick,
}: MapUserToCardItemParams): UserCardItem {
  const userSkills = skillsByAuthor.get(user.id)
  const primarySkillId = userSkills?.teach[0]?.id ?? userSkills?.learn[0]?.id ?? user.id

  return {
    id: primarySkillId,
    name: user.name,
    city: user.city,
    age: getAge(user.birthDate),
    about: user.about,
    avatarUrl: user.avatarUrl ?? '',
    likesCount: user.likesCount,
    isFavorite,
    isExchangeRequested,
    teachingSkills: userSkills?.teach ?? [],
    learningSkills: userSkills?.learn ?? [],
    onFavoriteClick,
    onDetailsClick: () => onDetailsClick(primarySkillId),
  }
}

const normalizeTagKey = (value?: string) => value?.trim().toLowerCase() ?? ''

export function resolveTagCategoryKey(
  rawCategory: string | undefined,
  validKeys: readonly string[],
  aliases: Record<string, string> = {},
): string {
  const norm = normalizeTagKey(rawCategory)
  if (aliases[norm]) return aliases[norm]

  const direct = validKeys.find((k) => normalizeTagKey(k) === norm)
  return direct ?? 'default'
}