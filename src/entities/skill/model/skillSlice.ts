import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import { fetchSkills, fetchSkillById } from '@/api/skills'
import type { Skill } from './types'

export interface SkillsState {
  items: Skill[]
  currentSkill: Skill | null
  isLoading: boolean
  error: string | null
}

const initialState: SkillsState = {
  items: [],
  currentSkill: null,
  isLoading: false,
  error: null,
}

// Получение всех навыков с сервера
export const getSkills = createAsyncThunk('skills/getSkills', async (_, { rejectWithValue }) => {
  try {
    return await fetchSkills()
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : 'Ошибка загрузки навыков')
  }
})

// Получение одного навыка по ID
export const getSkillById = createAsyncThunk(
  'skills/getSkillById',
  async (id: string, { rejectWithValue }) => {
    try {
      const skill = await fetchSkillById(id)
      if (!skill) {
        return rejectWithValue('Навык не найден')
      }
      return skill
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Ошибка загрузки навыка')
    }
  },
)

export const addSkillAsync = createAsyncThunk(
  'skills/addSkillAsync',
  async (skill: Skill, { rejectWithValue }) => {
    try {
      // Сохраняем на "сервер"
      const { saveSkill } = await import('@/api/skills')
      saveSkill(skill)
      return skill
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Ошибка добавления навыка')
    }
  },
)

const skillsSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSkills.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getSkills.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload
      })
      .addCase(getSkills.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Неизвестная ошибка'
      })
      .addCase(getSkillById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getSkillById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentSkill = action.payload
      })
      .addCase(getSkillById.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Неизвестная ошибка'
      })
      .addCase(addSkillAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(addSkillAsync.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
        state.isLoading = false
      })
      .addCase(addSkillAsync.rejected, (state, action) => {
        state.error = (action.payload as string) || 'Неизвестная ошибка'
        state.isLoading = false
      })
  },
})

export default skillsSlice.reducer
