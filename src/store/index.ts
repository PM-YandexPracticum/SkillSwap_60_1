import { configureStore } from '@reduxjs/toolkit'
import { userReducer } from '@/entities/user'
import { skillsReducer } from '@/entities/skill'
import { notificationsReducer } from '@/entities/notification'

export const store = configureStore({
  reducer: {
    user:userReducer,
    skills: skillsReducer,
    notifications: notificationsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
