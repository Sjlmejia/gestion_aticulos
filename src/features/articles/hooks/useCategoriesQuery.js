import { useQuery } from '@tanstack/react-query'
import { listCategories } from '../services/categoryApi'
import { qk } from '../services/queryKeys'

export function useCategories() {
  return useQuery({ queryKey: qk.categories, queryFn: listCategories, staleTime: 5 * 60 * 1000 })
}
