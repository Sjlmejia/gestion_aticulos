import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite, setRating, selectIsFavorite, selectRatingById } from '../redux/favoritesSlice'

export function useFavorite(id) {
  const dispatch = useDispatch()
  const isFavorite = useSelector(selectIsFavorite(id))
  const rating = useSelector(selectRatingById(id))
  const toggle = () => dispatch(toggleFavorite(id))
  const rate = (value) => dispatch(setRating({ id, value }))
  return { isFavorite, rating, toggle, rate }
}
