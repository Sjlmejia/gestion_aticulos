import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  favorites: [],
  ratings: {}
}

const slice = createSlice({
  name: 'articlesUi',
  initialState,
  reducers: {
    toggleFavorite(state, action) {
      const id = String(action.payload)
      const idx = state.favorites.indexOf(id)
      if (idx >= 0) state.favorites.splice(idx, 1)
      else state.favorites.push(id)
    },
    setRating(state, action) {
      const { id, value } = action.payload
      const n = Number(value)
      state.ratings[String(id)] = Math.max(0, Math.min(5, isNaN(n) ? 0 : n))
    },
    clearAll(state) {
      state.favorites = []
      state.ratings = {}
    },
    hydrateFromStorage(state, action) {
      const { favorites, ratings } = action.payload || {}
      if (Array.isArray(favorites)) state.favorites = favorites
      if (ratings && typeof ratings === 'object') state.ratings = ratings
    }
  }
})

export const { toggleFavorite, setRating, clearAll, hydrateFromStorage } = slice.actions

export const selectFavorites = (s) => s.favorites.favorites
export const selectIsFavorite = (id) => (s) => s.favorites.favorites.includes(String(id))
export const selectRatings = (s) => s.favorites.ratings
export const selectRatingById = (id) => (s) => s.favorites.ratings[String(id)] || 0

export default slice.reducer
