import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface ExchangeNotification {
  id: string
  authorName: string
  skillId: string
  date: string
}

export interface NotificationsState {
  items: ExchangeNotification[]
}

const initialState: NotificationsState = {
  items: [],
}

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addExchangeNotification: (state, action: PayloadAction<Omit<ExchangeNotification, 'date'>>) => {
      state.items.unshift({
        ...action.payload,
        date: new Date().toLocaleString('ru-RU'),
      })
    },
    clearNotifications: (state) => {
      state.items = []
    },
  },
})

export const { addExchangeNotification, clearNotifications } = notificationsSlice.actions
export default notificationsSlice.reducer