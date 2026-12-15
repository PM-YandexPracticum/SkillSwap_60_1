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

const skillsSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {
    // Добавление нового навыка
    addSkill: (state, action: PayloadAction<Skill>) => {
      state.items.unshift(action.payload)
    },

    // Обновление данных навыка
    updateSkill: (state, action: PayloadAction<Partial<Skill> & { id: string }>) => {
      const index = state.items.findIndex((skill) => skill.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload }
      }
      if (state.currentSkill?.id === action.payload.id) {
        state.currentSkill = { ...state.currentSkill, ...action.payload }
      }
    },

    // Удаление навыка по ID
    removeSkill: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((skill) => skill.id !== action.payload)
      if (state.currentSkill?.id === action.payload) {
        state.currentSkill = null
      }
    },
  },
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
  },
})

export const { addSkill, updateSkill, removeSkill } = skillsSlice.actions

export default skillsSlice.reducer
