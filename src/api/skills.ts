import type { Skill } from '@/shared/types'

const BASE_URL = '/db'
const STORAGE_KEY = 'skillswap_created_skills'

function getCreatedSkills(): Skill[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
}

export function saveSkill(skill: Skill): void {
  const skills = getCreatedSkills()

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...skills.filter((item) => item.id !== skill.id), skill]),
  )
}

export async function fetchSkills(): Promise<Skill[]> {
  const response = await fetch(`${BASE_URL}/skills.json`)
  if (!response.ok) throw new Error('Failed to fetch skills')

  const skills: Skill[] = await response.json()

  return [...skills, ...getCreatedSkills()]
}

export async function fetchSkillById(id: string): Promise<Skill | undefined> {
  const skills = await fetchSkills()
  return skills.find((skill) => skill.id === id)
}
