import { useState } from 'react'
import { useArticlesList } from '../hooks/useArticlesQuery'
import { useCategories } from '../hooks/useCategoriesQuery'
import ArticleCard from '../components/ArticleCard'
import ArticleForm from '../components/ArticleForm'
import { Link } from 'react-router-dom'

export default function ArticlesListPage() {
  const [page, setPage] = useState(1)
  const [q, setQ] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [showForm, setShowForm] = useState(false)

  const { data, isLoading, isError, error } = useArticlesList({
    page,
    pageSize: 9,
    q,
    categoryId
  })
  const { data: categories = [] } = useCategories()

  if (isLoading)
    return (
      <div className="max-w-[1100px] mx-auto mt-6 text-center text-(--color-text-secondary)">
        Cargando…
      </div>
    )

  if (isError)
    return (
      <div className="max-w-[1100px] mx-auto mt-6 text-center text-(--color-error)">
        Error: {error?.message || 'Error'}
      </div>
    )

  const handleApply = () => setPage(1)
  const handleClear = () => {
    setQ('')
    setCategoryId('')
    setPage(1)
  }

  return (
    <div className="max-w-[1100px] mx-auto my-6 space-y-6">
      <h2 className="text-2xl font-semibold text-(--color-text-primary)">Artículos</h2>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-3">

        <button
          data-testid="open-form"
          onClick={() => setShowForm((s) => !s)}
          className="
            px-4 py-2 rounded-lg text-sm font-medium
            bg-(--color-brand-blue) text-white
            hover:opacity-90 active:opacity-80 transition
          "
        >
          {showForm ? 'Cerrar formulario' : 'Nuevo artículo'}
        </button>
        <Link
          to="/articles/categories"
          className="h-10 px-4 rounded-lg border border-(--color-border-default)
                 text-(--color-text-secondary) hover:bg-(--color-bg-hover)"
        >
          Ver categorías
        </Link>
      </div>

      <div
        className="
          sticky top-2 z-10
          rounded-xl border border-(--color-border-default)
          bg-(--color-bg-base)/90 backdrop-blur
          shadow-sm p-4
        "
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            placeholder="Buscar…"
            data-testid="search-input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApply()}
            className="
              flex-1 min-w-[200px] h-10 px-3 rounded-lg
              border border-(--color-border-default)
              bg-(--color-bg-muted)
              text-(--color-text-primary)
              outline-none focus:ring-2 focus:ring-(--color-brand-blue)
            "
          />

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="
              h-10 px-3 rounded-lg
              border border-(--color-border-default)
              bg-(--color-bg-muted)
              text-(--color-text-primary)
              outline-none focus:ring-2 focus:ring-(--color-brand-blue)
            "
          >
            <option value="">Todas</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <button
              onClick={handleApply}
              className="
                h-10 px-4 rounded-lg text-sm font-medium
                bg-(--color-brand-green) text-white
                hover:opacity-90 active:opacity-80 transition
              "
            >
              Aplicar
            </button>
            <button
              onClick={handleClear}
              className="
                h-10 px-4 rounded-lg text-sm font-medium
                border border-(--color-border-default)
                text-(--color-text-secondary)
                hover:bg-(--color-bg-hover) transition
              "
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <ArticleForm
          onSuccess={() => {
            setShowForm(false)
            setPage(1)
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {data.items.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 pt-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1}
          className="
            px-3 py-2 rounded-md text-sm font-medium
            border border-(--color-border-default)
            text-(--color-text-secondary)
            hover:bg-(--color-bg-hover)
            disabled:opacity-60
          "
        >
          Anterior
        </button>

        <span className="text-sm text-(--color-text-tertiary)">
          Página {data.page} / {data.pages}
        </span>

        <button
          onClick={() => setPage((p) => Math.min(data.pages, p + 1))}
          disabled={page >= data.pages}
          className="
            px-3 py-2 rounded-md text-sm font-medium
            border border-(--color-border-default)
            text-(--color-text-secondary)
            hover:bg-(--color-bg-hover)
            disabled:opacity-60
          "
        >
          Siguiente
        </button>
      </div>
    </div>
  )
}
