import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { qk } from '../services/queryKeys'
import { listArticles, getArticle, createArticle, updateArticle } from '../services/articleApi'

export function useArticlesList(params) {
  return useQuery({
    queryKey: qk.articles.list(params),
    queryFn: () => listArticles(params),
    keepPreviousData: true,
    retry: 1
  })
}

export function useArticleDetail(id) {
  return useQuery({
    queryKey: qk.articles.detail(id),
    queryFn: () => getArticle(id),
    enabled: !!id,
    retry(failureCount, error) {
      if (error?.status === 404) return false
      return failureCount < 2
    }
  })
}

export function useCreateArticle() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createArticle,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.articles.root })
    }
  })
}

export function useUpdateArticle() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, patch }) => updateArticle(id, patch),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: qk.articles.detail(data.id) })
      qc.invalidateQueries({ queryKey: qk.articles.root })
    }
  })
}
