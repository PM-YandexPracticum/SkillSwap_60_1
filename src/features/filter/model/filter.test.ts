import { describe, expect, it } from 'vitest'
import type { User, Skill } from '@/shared/types'
import type { FilterParams } from './types'
import { filterUsers } from './filter'

const users: User[] = [
  {
    id: '1',
    name: 'Мария',
    gender: 'female',
    city: 'Москва',
    email: 'maria@example.com',
    password: 'test',
    birthDate: '1995-03-14',
    about: '',
    avatarUrl: null,
    likesCount: 0,
    createdAt: '',
  },
  {
    id: '2',
    name: 'Александр',
    gender: 'male',
    city: 'Санкт-Петербург',
    email: 'alex@example.com',
    password: 'test',
    birthDate: '1988-07-22',
    about: '',
    avatarUrl: null,
    likesCount: 0,
    createdAt: '',
  },
]

const skills: Skill[] = [
  {
    id: '1',
    title: 'Английский язык',
    description: '',
    type: 'teach',
    category: 'Иностранные языки',
    tags: ['Английский'],
    imageUrl: [],
    authorId: '1',
    createdAt: '',
  },
  {
    id: '2',
    title: 'Фотография',
    description: '',
    type: 'learn',
    category: 'Творчество и искусство',
    tags: ['Фотография'],
    imageUrl: [],
    authorId: '2',
    createdAt: '',
  },
]

const initialFilters: FilterParams = {
  mode: 'all',
  gender: null,
  cityIds: [],
  skillIds: [],
}

describe('filterUsers', () => {
  it('возвращает всех пользователей без фильтров', () => {
    expect(filterUsers(users, skills, initialFilters)).toEqual(users)
  })

  it('фильтрует по полу', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        gender: 'Женский',
      }),
    ).toEqual([users[0]])
  })

  it('фильтрует по городу', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        cityIds: ['Санкт-Петербург'],
      }),
    ).toEqual([users[1]])
  })

  it('фильтрует по нескольким городам', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        cityIds: ['Москва', 'Санкт-Петербург'],
      }),
    ).toEqual(users)
  })

  it('фильтрует по категории', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        skillIds: ['foreign-languages'],
      }),
    ).toEqual([users[0]])
  })

  it('фильтрует по подкатегории', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        skillIds: ['photography'],
      }),
    ).toEqual([users[1]])
  })

  it('находит пользователей, которые могут научить', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        mode: 'wantToLearn',
      }),
    ).toEqual([users[0]])
  })

  it('находит пользователей, которые хотят научиться', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        mode: 'canTeach',
      }),
    ).toEqual([users[1]])
  })

  it('применяет несколько фильтров одновременно', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        gender: 'Женский',
        cityIds: ['Москва'],
        skillIds: ['english'],
        mode: 'wantToLearn',
      }),
    ).toEqual([users[0]])
  })

  it('возвращает пустой массив при отсутствии совпадений', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        cityIds: ['Казань'],
      }),
    ).toEqual([])
  })

  it('обрабатывает пустой список пользователей', () => {
    expect(filterUsers([], skills, initialFilters)).toEqual([])
  })
  it('фильтрует по нескольким навыкам', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        skillIds: ['english', 'photography'],
      }),
    ).toEqual(users)
  })

  it('исключает пользователя при несовпадении одного из фильтров', () => {
    expect(
      filterUsers(users, skills, {
        ...initialFilters,
        gender: 'Женский',
        cityIds: ['Санкт-Петербург'],
      }),
    ).toEqual([])
  })
})
