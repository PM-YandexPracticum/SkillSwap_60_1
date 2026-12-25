import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchUserById, fetchUsers, loginUserApi, registerUserApi, toggleLikedUserApi, getUserApi, logoutApi, updateUserApi, addExchangeProposalApi } from '@/api/users'
import type { User, AuthUser } from './types'

const STORAGE_KEY = 'skillswap_auth_user'

export interface UserState {
  currentUser: User | null
  authUser: AuthUser | null
  users: User[]
  isAuth: boolean
  isLoading: boolean
  error: string | null
  likedUsersIds: string[]
  learn: string[]
  exchangeProposal: string[]
}

const initialState: UserState = {
  currentUser: null,
  authUser: null,
  users: [],
  isAuth: false,
  isLoading: false,
  error: null,
  likedUsersIds:[],
  learn:[],
  exchangeProposal:[]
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
  async (_, { rejectWithValue }) => {
    try {
      const authUser = await getUserApi()
      if (!authUser) return null
      const user = await fetchUserById(authUser.id)
      if (user) {
        return { authUser, user }
      } else {
        return rejectWithValue('Ошибка входа')
      }
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY)
      return rejectWithValue('Ошибка восстановления сессии')
    }
  },
)

export const loginAsync = createAsyncThunk(
  'user/loginAsync',
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const authUser = await loginUserApi(credentials.email, credentials.password)
      const user = await fetchUserById(authUser.id)
      if (user) {
        return { authUser, user }
      } else {
        return rejectWithValue('Ошибка входа')
      }
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Ошибка входа')
    }
  },
)

export const registerAsync = createAsyncThunk(
  'user/registerAsync',
  async (data: { email: string; password: string; profile: Partial<User> }, { rejectWithValue }) => {
    try {
      const authUser = await registerUserApi(data.email, data.password, data.profile)
      const user = await fetchUserById(authUser.id)
      if (user) {
        return { authUser, user }
      } else {
        return rejectWithValue('Ошибка входа')
      }
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Ошибка регистрации')
    }
  },
)

export const toggleLikedUserAsync = createAsyncThunk(
  'user/toggleLikedUserAsync',
  async (userId: string, { rejectWithValue }) => {
    try {
      const likedUsersIds = await toggleLikedUserApi(userId)
      return likedUsersIds
    } catch (error) {
      return rejectWithValue('Ошибка обновления лайков')
    }
  },
)

export const addExchangeProposalAsync = createAsyncThunk(
  'user/addExchangeProposalAsync',
  async (proposal: string, { rejectWithValue }) => {
    try {
      const updated = await addExchangeProposalApi(proposal)
      return updated
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Ошибка добавления предложения')
    }
  },
)

export const logoutAsync = createAsyncThunk(
  'user/logoutAsync',
  async (_, { rejectWithValue }) => {
    try {
      await logoutApi()
      return true
    } catch (error) {
      return rejectWithValue('Ошибка выхода')
    }
  },
)

export const updateUserAsync = createAsyncThunk(
  'user/updateUserAsync',
  async (data: Partial<User>, { rejectWithValue }) => {
    try {
      const updatedUser = await updateUserApi(data)
      return updatedUser
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Ошибка обновления профиля')
    }
  },
)

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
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
      .addCase(restoreAuth.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(restoreAuth.fulfilled, (state, action) => {
        state.authUser = action.payload?.authUser ?? null
        state.isLoading = false
        if (action.payload?.authUser) {
          state.isAuth = true
          state.currentUser = action.payload?.user ?? null
          state.likedUsersIds = state.currentUser?.likedUserIds ?? []
          state.exchangeProposal = state.currentUser?.exchangeProposal ?? []
        } else {
          state.isAuth = false
          state.currentUser =  null
          state.likedUsersIds = []
        }
        
      })
      .addCase(restoreAuth.rejected, (state) => {
        state.authUser = null
        state.isAuth = false
        state.currentUser = null
      })

      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        const { authUser, user } = action.payload
        state.authUser = authUser
        state.currentUser = user
        state.isAuth = true
        state.error = null
        state.likedUsersIds = user.likedUserIds ?? []
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser))
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Ошибка входа'
      })

      .addCase(registerAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        const { authUser, user } = action.payload
        state.authUser = authUser
        state.currentUser = user
        state.users.push(user)
        state.isAuth = true
        state.error = null
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser))
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Ошибка регистрации'
      })

      .addCase(toggleLikedUserAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(toggleLikedUserAsync.fulfilled, (state, action) => {
        state.likedUsersIds = action.payload
      })
      .addCase(toggleLikedUserAsync.rejected, (state, action) => {
        state.error = (action.payload as string) || 'Ошибка обновления избранного'
      })

      .addCase(logoutAsync.pending, (state) => {
        state.isLoading = true
      })
      .addCase(logoutAsync.fulfilled, (state) => {
        state.authUser = null
        state.currentUser = null
        state.isAuth = false
        state.likedUsersIds = []
        state.isLoading = false
        state.error = null
      })
      .addCase(logoutAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Ошибка выхода'
      })
      .addCase(addExchangeProposalAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(addExchangeProposalAsync.fulfilled, (state, action) => {
        state.isLoading = false
        state.exchangeProposal = action.payload
        if (state.currentUser) {
          state.currentUser.exchangeProposal = action.payload
        }
      })
      .addCase(addExchangeProposalAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Ошибка добавления предложения'
      })
  },
})

export default userSlice.reducer
