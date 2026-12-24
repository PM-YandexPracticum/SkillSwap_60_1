import { Provider } from 'react-redux'
import { store } from '@/store'
import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { restoreAuth } from '@/entities/user'

interface StoreProviderProps {
  children: ReactNode
}

export function StoreProvider({ children }: StoreProviderProps) {
  useEffect(() => {
    store.dispatch(restoreAuth())
  }, [])

  return <Provider store={store}>{children}</Provider>
}
