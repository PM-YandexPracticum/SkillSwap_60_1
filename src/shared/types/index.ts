// ─── Skill ───────────────────────────────────────────────
export type SkillType = 'teach' | 'learn'

export interface Skill {
  id: string
  title: string
  description: string
  type: SkillType
  category: string
  tags: string[]
  imageUrl: string[]
  authorId: string
  createdAt: string
}

// ─── User ────────────────────────────────────────────────
export type Gender = 'male' | 'female'
export interface User {
  id: string
  name: string
  email: string
  password: string
  gender: Gender
  birthDate: string
  city: string
  about: string
  avatarUrl: string | null
  likesCount: number
  createdAt: string
  likedUserIds: string[]
  learn: string[]
  exchangeProposal: string[]
}

// ─── Request ─────────────────────────────────────────────
export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'inProgress' | 'done'

export interface SwapRequest {
  id: string
  skillId: string
  fromUserId: string
  toUserId: string
  status: RequestStatus
  createdAt: string
  updatedAt: string
}

// ─── Auth ────────────────────────────────────────────────
export interface AuthUser {
  id: string
  name: string
  email: string
  token: string
}
