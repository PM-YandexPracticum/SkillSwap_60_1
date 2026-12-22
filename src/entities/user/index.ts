export {
  default as userReducer,
  fetchUser,
  fetchAllUsers,
  login,
  register,
  logout,
  checkAuth,
  updateUser,
  incrementLikes,
  decrementLikes,
  toggleLikedUsers
} from './model/userSlice'
export type { UserState } from './model/userSlice'
export type { User, AuthUser } from './model/types'
