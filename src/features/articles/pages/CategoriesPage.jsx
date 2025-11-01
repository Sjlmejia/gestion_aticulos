import { useCategories } from '../hooks/useCategoriesQuery'
import { Link } from 'react-router-dom'

export default function CategoriesPage() {
  const { data = [], isLoading } = useCategories()

  if (isLoading) {
    return (
      <div className="max-w-[860px] mx-auto mt-10">
        <div className="animate-pulse space-y-3">
          <div className="h-6 w-48 bg-(--color-bg-muted) rounded"></div>
          <div className="h-4 w-2/3 bg-(--color-bg-muted) rounded"></div>
          <div className="h-4 w-1/3 bg-(--color-bg-muted) rounded"></div>
        </div>
      </div>
    )
  }

  const byParent = data.reduce((acc, c) => {
    const k = c.parentId || 'root'
    acc[k] = acc[k] || []
    acc[k].push(c)
    return acc
  }, {})

  return (
    <div className="max-w-[860px] mx-auto my-8">
      <header className="mb-6">
        <h2 className="text-2xl font-semibold text-(--color-text-primary)">
          Categorías
        </h2>
        <p className="text-(--color-text-secondary) text-sm mt-1">
          Explora las categorías y sus subcategorías para filtrar artículos.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(byParent.root || []).map((cat) => (
          <div
            key={cat.id}
            className="
              border border-(--color-border-default)
              rounded-2xl p-5 bg-(--color-bg-base)
              shadow-sm hover:shadow-md hover:-translate-y-0.5
              transition-all duration-200
              flex flex-col
            "
          >
            <Link
              to={`/articles?categoryId=${cat.id}`}
              className="
                text-lg font-semibold text-(--color-brand-blue)
                hover:underline decoration-2
              "
            >
              {cat.name}
            </Link>

            {byParent[cat.id] && (
              <ul className="mt-3 pl-3 border-l border-(--color-border-default) space-y-1">
                {byParent[cat.id].map((sub) => (
                  <li key={sub.id}>
                    <Link
                      to={`/articles?categoryId=${sub.id}`}
                      className="
                        text-sm text-(--color-text-secondary)
                        hover:text-(--color-brand-blue)
                        transition
                      "
                    >
                      {sub.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
