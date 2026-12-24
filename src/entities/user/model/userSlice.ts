import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import { fetchUserById, fetchUsers } from '@/api/users'
import type { User, AuthUser } from './types'

const STORAGE_KEY = 'skillswap_auth_user'

export interface UserState {
  currentUser: User | null
  authUser: AuthUser | null
  users: User[]
  isAuth: boolean
  isLoading: boolean
  error: string | null
  likedUsersId: string[]
}

const initialState: UserState = {
  currentUser: null,
  authUser: null,
  users: [],
  isAuth: false,
  isLoading: false,
  error: null,
  likedUsersId:[]
}

// Получение данных пользователя по ID
export const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (id: string, { rejectWithValue }) => {
    try {
      const user = await fetchUserById(id)
      if (!user) {
        return rejectWithValue('Пользователь не найден')
      }
      return user
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка загрузки пользователя',
      )
    }
  },
)

// Получение списка всех пользователей
export const fetchAllUsers = createAsyncThunk(
  'user/fetchAllUsers',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchUsers()
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка загрузки списка пользователей',
      )
    }
  },
)

export const restoreAuth = createAsyncThunk(
  'user/restoreAuth',
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEY)
      if (savedUser) {
        const authUser = JSON.parse(savedUser) as AuthUser
        dispatch(login(authUser))
        const user = await fetchUserById(authUser.id)
        if (user) {
          dispatch(fetchUser.fulfilled(user, 'user/fetchUser', authUser.id))
        }
      }
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY)
      return rejectWithValue('Ошибка восстановления сессии')
    }
  },
)

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Вход пользователя
    login: (state, action: PayloadAction<AuthUser>) => {
      state.authUser = action.payload
      state.isAuth = true
      state.error = null
      localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload))
    },

    // Регистрация нового пользователя
    register: (state, action: PayloadAction<{ authUser: AuthUser; profile: User }>) => {
      state.authUser = action.payload.authUser
      state.currentUser = action.payload.profile
      state.users.push(action.payload.profile)
      state.isAuth = true
      state.error = null
      localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload.authUser))
    },

    // Выход пользователя
    logout: (state) => {
      state.authUser = null
      state.currentUser = null
      state.isAuth = false
      state.error = null
      state.likedUsersId = []
      localStorage.removeItem(STORAGE_KEY)
    },



    // Проверка авторизации при старте приложения
    checkAuth: (state) => {
      const savedUser = localStorage.getItem(STORAGE_KEY)
      if (savedUser) {
        try {
          state.authUser = JSON.parse(savedUser) as AuthUser
          state.isAuth = true
        } catch {
          localStorage.removeItem(STORAGE_KEY)
          state.isAuth = false
        }
      }
    },

    // Обновление данных профиля
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload }
      }
      if (state.authUser && (action.payload.name || action.payload.email)) {
        state.authUser = {
          ...state.authUser,
          name: action.payload.name ?? state.authUser.name,
          email: action.payload.email ?? state.authUser.email,
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.authUser))
      }
    },

    // Прибавление лайка
    incrementLikes: (state) => {
      if (state.currentUser) {
        state.currentUser.likesCount += 1
      }
    },

    // Отнимание лайка
    decrementLikes: (state) => {
      if (state.currentUser && state.currentUser.likesCount > 0) {
        state.currentUser.likesCount -= 1
      }
    },

    toggleLikedUsers: (state, action:PayloadAction<string>) => {
      if (state.likedUsersId.includes(action.payload)) {
        state.likedUsersId = state.likedUsersId.filter((id: string) => id !== action.payload)
      } else {
        state.likedUsersId.push(action.payload)
      }

    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentUser = action.payload
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Неизвестная ошибка'
      })
      .addCase(fetchAllUsers.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.isLoading = false
        state.users = action.payload
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Неизвестная ошибка'
      })
      .addCase(restoreAuth.rejected, (state) => {
        state.authUser = null
        state.isAuth = false
        state.currentUser = null
      })
  },
})

export const { login, register, logout, checkAuth, updateUser, incrementLikes, decrementLikes, toggleLikedUsers } =
  userSlice.actions

export default userSlice.reducer
