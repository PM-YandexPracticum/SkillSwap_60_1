export {
  default as userReducer,
  fetchUser,
  fetchAllUsers,
  toggleLikedUserAsync,
  logoutAsync,
  loginAsync,
  registerAsync,
  updateUserAsync,
  restoreAuth
} from './model/userSlice'
export type { UserState } from './model/userSlice'
export type { User, AuthUser } from './model/types'
