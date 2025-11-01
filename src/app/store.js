import { configureStore } from '@reduxjs/toolkit'
import favoritesReducer from '../features/articles/redux/favoritesSlice'
import { loadState, saveState } from '../features/articles/redux/persist'

const preloaded = loadState()

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer
  },
  preloadedState: preloaded?.redux || undefined
})

store.subscribe(() => {
  const state = store.getState()
  saveState({ redux: { favorites: state.favorites } })
})
