import { useFavorite } from '../hooks/useFavorites'

export default function ArticleCard({ article }) {
  const { isFavorite, rating, toggle, rate } = useFavorite(article.id)
  const stars = [1, 2, 3, 4, 5]

  return (
    <div
      className="
        relative overflow-hidden
        rounded-2xl
        border border-(--color-border-strong)
        bg-(--color-bg-base)
        shadow-sm
        hover:shadow-lg hover:-translate-y-0.5
        transition
      "
    >
      <div className="h-1 w-full bg-(--color-brand-blue)/70" />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-(--color-text-primary) truncate">
              {article.title}
            </h3>
            <p className="text-sm text-(--color-text-secondary) mt-1 leading-relaxed line-clamp-2">
              {article.content}
            </p>
          </div>

          <button
            onClick={toggle}
            className={`
              shrink-0 h-9 w-9 grid place-items-center rounded-full
              border border-(--color-border-default)
              bg-(--color-bg-muted)
              transition
              ${isFavorite ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400 hover:bg-(--color-bg-hover)'}
            `}
            title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            {isFavorite ? '★' : '☆'}
          </button>
        </div>

        <div className="mt-4 border-t border-(--color-border-default)" />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1">
            {stars.map((n) => (
              <button
                key={n}
                onClick={() => rate(n)}
                className={`
                  text-lg leading-none transition
                  ${rating >= n
                    ? 'text-(--color-brand-blue)'
                    : 'text-(--color-text-tertiary) hover:text-(--color-text-secondary)'}
                `}
                aria-label={`Calificar ${n}`}
              >
                ★
              </button>
            ))}
            <span className="ml-2 text-sm text-(--color-text-tertiary)">{rating}/5</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => rate(0)}
              className="
                h-8 px-3 rounded-md text-xs font-medium
                border border-(--color-border-default)
                text-(--color-text-secondary)
                hover:bg-(--color-bg-hover)
                transition
              "
            >
              Reset
            </button>
            <a
              href={`/articles/${article.id}`}
              className="
                h-8 px-3 grid place-items-center rounded-md text-xs font-medium
                bg-(--color-brand-blue) text-white
                hover:opacity-90 active:opacity-80 transition
              "
            >
              Ver detalle
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
