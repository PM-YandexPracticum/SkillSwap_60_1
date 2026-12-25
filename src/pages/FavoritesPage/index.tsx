import { useCallback, useEffect, useMemo, useState } from 'react'
import { generatePath, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { FavoritesPageUI } from '@/wigets/pages/FavoritesPageUI'
import type { UserCardItem } from '@/wigets/UserCardsContainer'
import { filterUsers, type FilterParams } from '@/features/filter'
import { initialFilters, type FiltersState } from '@/wigets/FiltersUI'
import { fetchAllUsers, toggleLikedUserAsync } from '@/entities/user'
import {
  buildUserSkillsIndex,
  getAge as calcAge,
  mapUserToCardItem,
} from '@/entities/user/lib/mapUserToCardItem'
import { getSkills } from '@/entities/skill'
import type { Skill } from '@/entities/skill'
import { User } from '@/entities/user'
import { ROUTES } from '@/shared/lib/constants'

export { calcAge }

export default function FavoritesPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const { users, likedUsersIds, isAuth, authUser } = useAppSelector((s) => s.user)
  const { items: skills } = useAppSelector((s) => s.skills)
  const requestedIds = useMemo(() => new Set<string>(), [])

  const [filters, setFilters] = useState<FiltersState>(initialFilters)

  useEffect(() => {
    if (users.length === 0) {
      dispatch(fetchAllUsers())
    }
  }, [dispatch, users.length])

  useEffect(() => {
    if (skills.length === 0) {
      dispatch(getSkills())
    }
  }, [dispatch, skills.length])

  const { skillsByAuthor, skillToUserId } = useMemo(
    () => buildUserSkillsIndex(users as unknown as User[], skills as unknown as Skill[]),
    [users, skills],
  )

  const favoriteUsers = useMemo(
    () =>
      filterUsers(
        users.filter((user) => likedUsersIds.includes(user.id)),
        skills,
        filters as FilterParams,
      ),
    [users, likedUsersIds, skills, filters],
  )

  const handleFavoriteClick = useCallback(
    (id: string) => {
      dispatch(toggleLikedUserAsync(id))
    },
    [dispatch],
  )

  const openSkillPage = useCallback(
    (cardOrSkillId: string) => {
      const clickedSkill = skills.find((skill) => skill.id === cardOrSkillId)
      const mappedAuthorId = skillToUserId.get(cardOrSkillId)
      const authorId = clickedSkill?.authorId ?? mappedAuthorId ?? cardOrSkillId
      const authorSkills = skills.filter((skill) => skill.authorId === authorId)
      const indexedSkills = skillsByAuthor.get(authorId)

      const skillId =
        clickedSkill?.id ??
        (mappedAuthorId ? cardOrSkillId : undefined) ??
        authorSkills.find((s) => s.type === 'teach')?.id ??
        indexedSkills?.teach[0]?.id ??
        authorSkills.find((s) => s.type === 'learn')?.id ??
        indexedSkills?.learn[0]?.id ??
        cardOrSkillId

      navigate(generatePath(ROUTES.SKILL, { id: skillId }), {
        state: { skillId, userId: authorId },
      })
    },
    [navigate, skills, skillToUserId, skillsByAuthor],
  )

  const cardItems: UserCardItem[] = useMemo(
    () =>
      favoriteUsers.map((user) => ({
        ...mapUserToCardItem({
          user: user as unknown as User,
          skillsByAuthor,
          isFavorite: true,
          isExchangeRequested: requestedIds.has(user.id),
          onFavoriteClick: () => handleFavoriteClick(user.id),
          onDetailsClick: (primarySkillId) => openSkillPage(primarySkillId),
        }),
        id: user.id,
        age: calcAge(user.birthDate),
        isButtonDisabled: false,
      })),
    [favoriteUsers, skillsByAuthor, requestedIds, handleFavoriteClick, openSkillPage],
  )

  const currentUser = authUser ? users.find((u) => u.id === authUser.id) : null

  return (
    <FavoritesPageUI
      users={cardItems}
      filters={filters}
      onFiltersChange={setFilters}
      isAuth={isAuth}
      userName={authUser?.name}
      userAvatar={currentUser?.avatarUrl ?? ''}
      favoritesUrl="/favorites"
    />
  )
}
