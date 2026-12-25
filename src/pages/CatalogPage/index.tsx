import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { generatePath, useNavigate } from 'react-router-dom'
import { HeaderFooter } from '@/wigets/HeaderFooter'
import { CatalogPageUI, type ActiveFilter } from '@/wigets/pages/CatalogPageUI'
import { filterUsers, type FilterParams } from '@/features/filter'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchAllUsers, toggleLikedUserAsync } from '@/entities/user'
import { getSkills } from '@/entities/skill'
import { ROUTES, SKILL_CATEGORIES } from '@/shared/lib/constants'
import type { UserCardItem } from '@/wigets/UserCardsContainer/UserCardsContainer'
import type { Skill, User } from '@/shared/types'

const PAGE_SIZE = 6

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

const LEARN_CATEGORY_MAP = new Map<string, string>()
  for (const category of SKILL_CATEGORIES) {
    for (const sub of category.subcategories) {
      LEARN_CATEGORY_MAP.set(sub.name, category.id)
    }
  }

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

function getTime(value: unknown): number {
  if (!value) return NaN
  return Date.parse(String(value))
}

export default function CatalogPage() {
  const [filters, setFilters] = useState<FilterParams>(INITIAL_FILTERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [showAllMode, setShowAllMode] = useState<'popular' | 'new' | null>(null)
  const [sortByNew, setSortByNew] = useState(true)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const loadMoreRef = useRef<HTMLDivElement | null>(null)

  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const { users, isAuth, authUser, currentUser, likedUsersIds, isLoading, error } =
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

  const { skillsByAuthor, skillToUserId } = useMemo(() => {
    const byAuthor = new Map<
      string,
      {
        teach: { id: string; title: string; category: string }[]
        learn: { id: string; title: string; category: string }[]
      }
    >()
    const toUserId = new Map<string, string>()

    for (const skill of skills as Skill[]) {
      toUserId.set(skill.id, skill.authorId)
      const bucket = byAuthor.get(skill.authorId) ?? { teach: [], learn: [] }
      const tag = {
        id: skill.id,
        title: skill.title,
        category: CATEGORY_KEY_MAP.get(skill.category) ?? 'default',
      }
      const user: User | undefined = users.find((u)=> u.id === skill.authorId)

      if (user) {
        (user.learn ?? []).map((title) => (
          bucket.learn.push({
            id: `learn-${user.id}-${title}`,
            title,
            category: LEARN_CATEGORY_MAP.get(title) ?? 'default',
          })
        ))
      }

      if (skill.type === 'teach') bucket.teach.push(tag)

      byAuthor.set(skill.authorId, bucket)
    }

    return { skillsByAuthor: byAuthor, skillToUserId: toUserId }
  }, [skills, users])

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
        avatarUrl: user.avatarUrl ?? '',
        likesCount: user.likesCount,
        isFavorite: likedUsersIds.includes(user.id),
        isExchangeRequested: requestedIds.has(user.id),
        teachingSkills: userSkills?.teach ?? [],
        learningSkills: userSkills?.learn ?? [],
        onFavoriteClick: () => dispatch(toggleLikedUserAsync(user.id)),
        onDetailsClick: () => handleOpenSkill(primarySkillId),
      }
    },
    [skillsByAuthor, likedUsersIds, requestedIds, dispatch, handleOpenSkill],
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

  const isLoadingMoreRef = useRef(false)

useEffect(() => {
  if (hasActiveFilters || visibleCount >= allCardItems.length) return
  const node = loadMoreRef.current
  if (!node) return

  let timer: ReturnType<typeof setTimeout> | null = null

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || isLoadingMoreRef.current) return
      isLoadingMoreRef.current = true
      setIsLoadingMore(true)
      timer = setTimeout(() => {
        setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, allCardItems.length))
        setIsLoadingMore(false)
        isLoadingMoreRef.current = false
      }, 1000)
    },
    { rootMargin: '100px' },
  )

  observer.observe(node)
  return () => {
    observer.disconnect()
    if (timer) clearTimeout(timer)
  }
}, [hasActiveFilters, visibleCount, allCardItems.length])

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
      if (!sortByNew) return (b.likesCount ?? 0) - (a.likesCount ?? 0)

      const aTime = 'createdAt' in a ? getTime(a.createdAt) : NaN
      const bTime = 'createdAt' in b ? getTime(b.createdAt) : NaN
      if (!Number.isNaN(aTime) && !Number.isNaN(bTime)) return bTime - aTime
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
    for (const skillId of filters.skillIds) {
      const category = SKILL_CATEGORIES.find(
        (cat) => cat.id === skillId || cat.subcategories.some((sub) => sub.id === skillId),
      )
      const sub = category?.subcategories.find((sub) => sub.id === skillId)
      
      list.push({
        id: `skill-${skillId}`,
        label: sub?.name ?? category?.name ?? skillId,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            skillIds: prev.skillIds.filter((id) => id !== skillId),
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

  const newUsers = useMemo(
    () =>
      [...users]
        .sort((a, b) => {
          const aTime = 'createdAt' in a ? getTime(a.createdAt) : NaN
          const bTime = 'createdAt' in b ? getTime(b.createdAt) : NaN
          if (!Number.isNaN(aTime) && !Number.isNaN(bTime)) return bTime - aTime
          return 0
        })
        .slice(0, 3)
        .map(toCardItem),
    [users, toCardItem],
  )

  const recommendedUsers = useMemo(
    () => allCardItems.slice(0, visibleCount),
    [allCardItems, visibleCount],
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
        newUsers={newUsers}
        recommendedUsers={recommendedUsers}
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

      {!hasActiveFilters && visibleCount < allCardItems.length && (
        <div ref={loadMoreRef} aria-hidden="true" style={{ height: 1 }} />
      )}
      {isLoadingMore && <p style={{ textAlign: 'center' }}>Загрузка...</p>}
    </HeaderFooter>
  )
}