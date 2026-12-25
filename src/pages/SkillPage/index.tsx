import { SimilarOfferItem, SkillPageUI } from '@/wigets/pages/SkillPageUI'
import { generatePath, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks.ts'
import NotFoundPage from '@/pages/NotFoundPage'
import { useEffect, useMemo, useState } from 'react'
import { getSkills } from '@/entities/skill'
import { fetchAllUsers, toggleLikedUserAsync, addExchangeProposalAsync } from '@/entities/user'
import { buildUserSkillsIndex, mapUserToCardItem } from '@/entities/user/lib/mapUserToCardItem'
import { HeaderFooter } from '@/wigets/HeaderFooter'
import { ROUTES, SKILL_CATEGORIES } from '@/shared/lib/constants.ts'
import { filterUsers } from '@/features/filter'
import { ModalApproved } from '@/shared/ui/ModalApproved/ModalApproved'
import type { Skill, User } from '@/shared/types'

export default function SkillPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const isCreatedModalOpen = location.state?.skillCreated === true
  const [showNotification, setShowNotification] = useState(false)

  const handleCloseCreatedModal = () => {
    navigate(location.pathname + location.search + location.hash, {
      replace: true,
      state: null,
    })
  }

  const dispatch = useAppDispatch()

  const skills = useAppSelector((state) => state.skills.items)
  const { users, likedUsersIds } = useAppSelector((state) => state.user)
  const requestedIds = useMemo(() => new Set<string>(), [])

  const allExchangeProposal = useAppSelector((state) => state.user.exchangeProposal);
  const isAuth = !!useAppSelector(state=>state.user.authUser);

  useEffect(() => {
    if (skills.length === 0) {
      dispatch(getSkills())
    }
    if (users.length === 0) {
      dispatch(fetchAllUsers())
    }
  }, [dispatch, skills.length, users.length])

  const { skillsByAuthor } = useMemo(
    () => buildUserSkillsIndex(users as User[], skills as Skill[]),
    [users, skills],
  )

  const skill = skills.find((item) => item.id === id)
  if (!skill) {
    return <NotFoundPage />
  }

  const author = users.find((user) => user.id === skill.authorId)
  if (!author) {
    return <NotFoundPage code={500} />
  }

   const hasExchangeProposal = !!allExchangeProposal.find((item) => item === author.id)

  const handleProposeExchange = () => {
    if(!isAuth) {
      navigate(ROUTES.REGISTER)
      return
    }
    setShowNotification(true)
    dispatch(addExchangeProposalAsync(id ?? ''))
  }

  const authorCard = {
    ...mapUserToCardItem({
      user: author as User,
      skillsByAuthor,
      isFavorite: likedUsersIds.includes(author.id),
      isExchangeRequested: requestedIds.has(author.id),
      onFavoriteClick: () => dispatch(toggleLikedUserAsync(author.id)),
      onDetailsClick: () => {},
    }),
    id: author.id,
  }

  const category = SKILL_CATEGORIES.find(
    (item) => item.id === skill.category || item.name === skill.category,
  )

  const similarUsers = category
    ? filterUsers(users, skills, {
        mode: 'wantToLearn',
        skillIds: [category.id],
        gender: null,
        cityIds: [],
      })
        .filter((user) => user.id !== author.id)
        .slice(0, 4)
    : []

  if (similarUsers.length < 4) {
    const otherUsers = filterUsers(users, skills, {
      mode: 'wantToLearn',
      skillIds: [],
      gender: null,
      cityIds: [],
    })
      .filter((user) => user.id !== author.id && !similarUsers.some((item) => item.id === user.id))
      .slice(0, 4 - similarUsers.length)
    similarUsers.push(...otherUsers)
  }

  const similarOffers: SimilarOfferItem[] = similarUsers.flatMap((user) => {
    const userOffers = skills.filter((item) => item.authorId === user.id && item.type === 'teach')
    const offer = userOffers.find((item) => item.category === skill.category) ?? userOffers[0]
    if (!offer) return []

    const card = {
      ...mapUserToCardItem({
        user: user as User,
        skillsByAuthor,
        isFavorite: likedUsersIds.includes(user.id),
        isExchangeRequested: requestedIds.has(user.id),
        onFavoriteClick: () => dispatch(toggleLikedUserAsync(user.id)),
        onDetailsClick: () => navigate(generatePath(ROUTES.SKILL, { id: offer.id })),
      }),
      id: offer.id,
    }

    return [
      {
        ...card,
        id: offer.id,
        onDetailsClick: () => navigate(generatePath(ROUTES.SKILL, { id: offer.id })),
      },
    ]
  })

  return (
    <HeaderFooter notification={showNotification}>
      <SkillPageUI
        key={skill.id}
        author={authorCard}
        skill={{
          title: skill.title,
          categoryLabel: [skill.category, ...(skill.tags ?? [])].join(' / '),
          description: skill.description,
          images: skill.imageUrl,
          onProposeExchange: handleProposeExchange,
          hasExchangeProposal,
          textButton: hasExchangeProposal ? 'Обмен предложен' : 'Предложить обмен'
        }}
        similarOffers={similarOffers}
        isFavorite={authorCard.isFavorite}
        onToggleFavorite={authorCard.onFavoriteClick}
      />
      <ModalApproved
        isOpen={isCreatedModalOpen}
        onClose={handleCloseCreatedModal}
        imageSrc="/images/svg/Done.svg"
        title="Ваше предложение создано"
        buttonText="Готово"
      >
        Теперь вы можете предложить обмен
      </ModalApproved>
    </HeaderFooter>
  )
}
