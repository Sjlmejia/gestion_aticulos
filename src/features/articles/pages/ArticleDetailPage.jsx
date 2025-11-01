import { useParams } from 'react-router-dom'
import { useArticleDetail } from '../hooks/useArticlesQuery'
import { useFavorite } from '../hooks/useFavorites'
import ArticleForm from '../components/ArticleForm'

export default function ArticleDetailPage() {
  const { id } = useParams()
  const { data, isLoading, isError, error } = useArticleDetail(id)
  const { isFavorite, rating, toggle, rate } = useFavorite(id)

  if (isLoading) {
    return (
      <div className="max-w-[860px] mx-auto mt-8">
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-40 bg-(--color-bg-muted) rounded"></div>
          <div className="h-4 w-3/4 bg-(--color-bg-muted) rounded"></div>
          <div className="h-4 w-2/3 bg-(--color-bg-muted) rounded"></div>
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="max-w-[860px] mx-auto mt-8">
        <div className="rounded-xl border border-(--color-border-default) bg-(--color-error)/10 p-4">
          <p className="text-(--color-error) font-medium">
            Error: {error?.status === 404 ? 'No encontrado' : error?.message}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-[860px] mx-auto my-6 space-y-6">
      <div
        className="
          rounded-2xl border border-(--color-border-strong)
          bg-(--color-bg-base)
          shadow-sm hover:shadow-md transition
          p-6
        "
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-(--color-text-primary)">
              {data.title}
            </h2>
            <p className="mt-2 text-(--color-text-secondary) leading-relaxed">
              {data.content}
            </p>
            <p className="mt-3 text-sm text-(--color-text-tertiary)">
              Categoría:{' '}
              <span className="font-medium text-(--color-text-primary)">
                {data.categoryId}
              </span>
            </p>
          </div>

          <button
            onClick={toggle}
            title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            className={`
              ml-4 shrink-0 text-2xl transition-transform duration-200
              ${isFavorite
                ? 'text-yellow-400 scale-110'
                : 'text-gray-400 hover:text-yellow-400'}
            `}
          >
            {isFavorite ? '★' : '☆'}
          </button>
        </div>

        <div className="mt-5 border-t border-(--color-border-default)" />

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-sm text-(--color-text-tertiary)">Rating:</span>
          <span className="text-(--color-brand-blue) font-semibold">
            {rating}/5
          </span>

          <div className="flex gap-1 ml-2">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => rate(n)}
                className={`
                  w-8 h-8 rounded-md text-sm font-medium
                  border border-(--color-border-default)
                  hover:bg-(--color-bg-hover) transition
                  ${
                    rating === n
                      ? 'bg-(--color-brand-blue) text-white'
                      : 'text-(--color-text-secondary)'
                  }
                `}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ArticleForm
        initialData={data}
        onSuccess={() => alert('Artículo actualizado desde detalle ✅')}
      />
    </div>
  )
}
