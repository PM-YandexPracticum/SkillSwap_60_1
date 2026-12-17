export type FilterMode = 'all' | 'wantToLearn' | 'canTeach'

export type FilterGender = 'Мужской' | 'Женский'

export interface FilterParams {
  mode: FilterMode
  gender: FilterGender | null
  cityIds: string[]
  skillIds: string[]
}
