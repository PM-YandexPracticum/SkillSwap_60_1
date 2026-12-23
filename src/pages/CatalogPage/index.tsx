import { useCallback, useEffect, useMemo, useState } from 'react'
import { generatePath, useNavigate } from 'react-router-dom'
import { HeaderFooter } from '@/wigets/HeaderFooter'
import { CatalogPageUI, type ActiveFilter } from '@/wigets/pages/CatalogPageUI'
import { filterUsers, type FilterParams } from '@/features/filter'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchAllUsers, toggleLikedUsers } from '@/entities/user'
import { getSkills } from '@/entities/skill'
import { ROUTES, SKILL_CATEGORIES } from '@/shared/lib/constants'
import type { UserCardItem } from '@/wigets/UserCardsContainer/UserCardsContainer'
import type { Skill } from '@/shared/types'

const INITIAL_FILTERS: FilterParams = {
  mode: 'all',
  gender: null,
  cityIds: [],
  skillIds: [],
}

const CATEGORY_KEY_MAP = new Map<string, string>(
  SKILL_CATEGORIES.flatMap((category) => [
    [category.id, category.id],
    [category.name, category.id],
    ...category.subcategories.map((sub) => [sub.id, category.id] as const),
    ...category.subcategories.map((sub) => [sub.name, category.id] as const),
  ]),
)

function getAge(birthDate?: string): number {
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

export default function CatalogPage() {
  const [filters, setFilters] = useState<FilterParams>(INITIAL_FILTERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [showAllMode, setShowAllMode] = useState<'popular' | 'new' | null>(null)
  const [sortByNew, setSortByNew] = useState(true)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const { users, isAuth, authUser, currentUser, likedUsersId, isLoading, error } =
    useAppSelector((state) => state.user)
  const { items: skills } = useAppSelector((state) => state.skills)
  const requestedIds = useMemo(() => new Set<string>(), [])

  useEffect(() => {
    if (users.length === 0 && !isLoading && !error) {
      dispatch(fetchAllUsers())
    }
    if (skills.length === 0) {
      dispatch(getSkills())
    }
  }, [dispatch, users.length, skills.length, isLoading, error])

  const skillsByAuthor = useMemo(() => {
    const map = new Map<
      string,
      {
        teach: { id: string; title: string; category: string }[]
        learn: { id: string; title: string; category: string }[]
      }
    >()

    for (const skill of skills as Skill[]) {
      const bucket = map.get(skill.authorId) ?? { teach: [], learn: [] }
      const tag = {
        id: skill.id,
        title: skill.title,
        category: CATEGORY_KEY_MAP.get(skill.category) ?? 'default',
      }

      if (skill.type === 'teach') bucket.teach.push(tag)
      else if (skill.type === 'learn') bucket.learn.push(tag)

      map.set(skill.authorId, bucket)
    }

    return map
  }, [skills])

  const skillToUserId = useMemo(() => {
    const map = new Map<string, string>()
    for (const skill of skills as Skill[]) {
      map.set(skill.id, skill.authorId)
    }
    return map
  }, [skills])

  const handleOpenSkill = useCallback(
    (cardOrSkillId: string) => {
      const userId = skillToUserId.get(cardOrSkillId) ?? cardOrSkillId
      const userSkills = skillsByAuthor.get(userId)
      const skillId = skillToUserId.has(cardOrSkillId)
        ? cardOrSkillId
        : userSkills?.teach[0]?.id ?? userSkills?.learn[0]?.id ?? cardOrSkillId

      navigate(generatePath(ROUTES.SKILL, { id: skillId }), {
        state: { skillId, userId },
      })
    },
    [navigate, skillToUserId, skillsByAuthor],
  )

  const toCardItem = useCallback(
    (user: (typeof users)[number]): UserCardItem => {
      const userSkills = skillsByAuthor.get(user.id)
      const primarySkillId = userSkills?.teach[0]?.id ?? userSkills?.learn[0]?.id ?? user.id

      return {
        id: primarySkillId,
        name: user.name,
        city: user.city,
        age: getAge(user.birthDate),
        about: user.about,
        avatarUrl: `${user.avatarUrl}`,
        likesCount: user.likesCount,
        isFavorite: likedUsersId.includes(user.id),
        isExchangeRequested: requestedIds.has(user.id),
        teachingSkills: userSkills?.teach ?? [],
        learningSkills: userSkills?.learn ?? [],
        onFavoriteClick: () => dispatch(toggleLikedUsers(user.id)),
        onDetailsClick: () => handleOpenSkill(primarySkillId),
      }
    },
    [skillsByAuthor, likedUsersId, requestedIds, dispatch, handleOpenSkill],
  )

  const allCardItems = useMemo(() => users.map(toCardItem), [users, toCardItem])

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const hasActiveFilters =
    filters.mode !== 'all' ||
    Boolean(filters.gender) ||
    filters.cityIds.length > 0 ||
    filters.skillIds.length > 0 ||
    Boolean(normalizedQuery) ||
    showAllMode !== null

  const filteredItems = useMemo(() => {
    const byFilters = filterUsers(users, skills, filters)
    const bySearch = normalizedQuery
      ? byFilters.filter((user) => {
          const matchesUser =
            user.name.toLowerCase().includes(normalizedQuery) ||
            user.about.toLowerCase().includes(normalizedQuery) ||
            user.city.toLowerCase().includes(normalizedQuery)

          const matchesSkill = (skills as Skill[]).some(
            (skill) =>
              skill.authorId === user.id &&
              (skill.title.toLowerCase().includes(normalizedQuery) ||
                skill.category.toLowerCase().includes(normalizedQuery) ||
                skill.tags?.some((tag) => tag.toLowerCase().includes(normalizedQuery))),
          )

          return matchesUser || matchesSkill
        })
      : byFilters

    const sortedUsers = [...bySearch].sort((a, b) => {
      if (!sortByNew) {
        return (b.likesCount ?? 0) - (a.likesCount ?? 0)
      }

      const aTime = 'createdAt' in a && a.createdAt ? Date.parse(String(a.createdAt)) : NaN
      const bTime = 'createdAt' in b && b.createdAt ? Date.parse(String(b.createdAt)) : NaN
      if (!Number.isNaN(aTime) && !Number.isNaN(bTime)) {
        return bTime - aTime
      }

      return 0
    })

    return sortedUsers.map(toCardItem)
  }, [users, skills, filters, normalizedQuery, sortByNew, toCardItem])

  const activeFilters: ActiveFilter[] = useMemo(() => {
    const list: ActiveFilter[] = []
    if (showAllMode) {
      list.push({
        id: 'show-all',
        label: showAllMode === 'popular' ? 'Популярное' : 'Новое',
        onRemove: () => setShowAllMode(null),
      })
    }
    if (normalizedQuery) {
      list.push({
        id: 'search',
        label: `Поиск: ${searchQuery.trim()}`,
        onRemove: () => setSearchQuery(''),
      })
    }
    if (filters.mode !== 'all') {
      list.push({
        id: 'mode',
        label: filters.mode === 'wantToLearn' ? 'Хочу научиться' : 'Могу научить',
        onRemove: () => setFilters((prev) => ({ ...prev, mode: 'all' })),
      })
    }
    if (filters.gender) {
      list.push({
        id: 'gender',
        label: filters.gender,
        onRemove: () => setFilters((prev) => ({ ...prev, gender: null })),
      })
    }
    for (const city of filters.cityIds) {
      list.push({
        id: `city-${city}`,
        label: city,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            cityIds: prev.cityIds.filter((c) => c !== city),
          })),
      })
    }
    return list
  }, [showAllMode, filters, normalizedQuery, searchQuery])

  const popularUsers = useMemo(
    () =>
      [...allCardItems]
        .sort((a, b) => (b.likesCount ?? 0) - (a.likesCount ?? 0))
        .slice(0, 3),
    [allCardItems],
  )

  return (
    <HeaderFooter
      isAuth={isAuth}
      userName={currentUser?.name ?? authUser?.name}
      userAvatar={currentUser?.avatarUrl ?? undefined}
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <CatalogPageUI
        popularUsers={popularUsers}
        newUsers={allCardItems.slice(0, 3)}
        recommendedUsers={allCardItems}
        filters={filters}
        onFiltersChange={setFilters}
        onShowAllPopular={() => {
          setShowAllMode('popular')
          setSortByNew(false)
        }}
        onShowAllNew={() => {
          setShowAllMode('new')
          setSortByNew(true)
        }}
        onCardClick={handleOpenSkill}
        results={
          hasActiveFilters
            ? {
                users: filteredItems,
                activeFilters,
                sortLabel: sortByNew ? 'Сначала новые' : 'Сначала популярные',
                onSortClick: () => setSortByNew((prev) => !prev),
              }
            : undefined
        }
      />
    </HeaderFooter>
  )
}