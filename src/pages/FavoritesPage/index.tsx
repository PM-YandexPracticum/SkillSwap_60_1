// TODO: реализовать страницу FavoritesPage
import { useCallback, useMemo, useState, useEffect } from 'react'
import { useNavigate, generatePath } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { FavoritesPageUI } from '@/wigets/pages/FavoritesPageUI'
import type { UserCardItem } from '@/wigets/UserCardsContainer'
import { filterUsers, type FilterParams } from '@/features/filter'
import { initialFilters, type FiltersState } from '@/wigets/FiltersUI'
import { toggleLikedUserAsync, fetchAllUsers } from '@/entities/user'
import { getSkills } from '@/entities/skill'
import type { Skill } from '@/entities/skill'
import { ROUTES } from '@/shared/lib/constants'

const calcAge = (birthDate: string) => {
  const birth = new Date(birthDate)
  const now = new Date()
  let age = now.getFullYear() - birth.getFullYear()
  const monthDiff = now.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    age -= 1
  }
  return age
}

const getUserSkills = (skills: Skill[], userId: string) => ({
  teachingSkills: skills
    .filter((s) => s.authorId === userId && s.type === 'teach')
    .map(({ id, title, category }) => ({ id, title, category })),
  learningSkills: skills
    .filter((s) => s.authorId === userId && s.type === 'learn')
    .map(({ id, title, category }) => ({ id, title, category })),
})

export default function FavoritesPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { users, likedUsersIds, isAuth, authUser } = useAppSelector((s) => s.user)
  const { items: skills } = useAppSelector((s) => s.skills)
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
  const [filters, setFilters] = useState<FiltersState>(initialFilters)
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
    (cardId: string) => {
      const clickedSkill = skills.find((skill) => skill.id === cardId)
      const authorId = clickedSkill?.authorId ?? cardId
      const authorSkills = skills.filter((skill) => skill.authorId === authorId)
      const skillId =
        clickedSkill?.id ??
        authorSkills.find((s) => s.type === 'teach')?.id ??
        authorSkills.find((s) => s.type === 'learn')?.id ??
        cardId
      navigate(generatePath(ROUTES.SKILL, { id: skillId }), {
        state: { skillId, userId: authorId },
      })
    },
    [navigate, skills],
  )

  const cardItems: UserCardItem[] = useMemo(
    () =>
      favoriteUsers.map((user) => ({
        id: user.id,
        name: user.name,
        city: user.city,
        age: calcAge(user.birthDate),
        avatarUrl: user.avatarUrl ?? '',
        about: user.about,
        likesCount: user.likesCount,
        teachingSkills: getUserSkills(skills, user.id).teachingSkills,
        learningSkills: getUserSkills(skills, user.id).learningSkills,
        isFavorite: true,
        isExchangeRequested: false,
        isButtonDisabled: false,
        onFavoriteClick: () => handleFavoriteClick(user.id),
        onDetailsClick: () => openSkillPage(user.id),
      })),
    [favoriteUsers, skills, handleFavoriteClick, openSkillPage],
  )

  const currentUser = authUser ? users.find((u) => u.id === authUser.id) : null

  return (
    <>
      <FavoritesPageUI
        users={cardItems}
        filters={filters}
        onFiltersChange={setFilters}
        isAuth={isAuth}
        userName={authUser?.name}
        userAvatar={currentUser?.avatarUrl ?? ''}
        favoritesUrl="/favorites"
      />
    </>
  )
}
