import { useState } from 'react'
import { useCreateArticle, useUpdateArticle } from '../hooks/useArticlesQuery'
import { useCategories } from '../hooks/useCategoriesQuery'

export default function ArticleForm({ initialData, onSuccess, onCancel }) {
  const isEdit = !!initialData
  const [title, setTitle] = useState(initialData?.title || '')
  const [content, setContent] = useState(initialData?.content || '')
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || '')
  const [error, setError] = useState('')

  const { data: categories = [], isLoading: loadingCats } = useCategories()
  const { mutate: create, isPending: creating } = useCreateArticle()
  const { mutate: update, isPending: updating } = useUpdateArticle()

  const disabled = creating || updating
  const TITLE_MAX = 120
  const CONTENT_MAX = 2000
  const titleTooLong = title.length > TITLE_MAX
  const contentTooLong = content.length > CONTENT_MAX

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!title.trim() || !content.trim()) {
      setError('Debes ingresar título y contenido.')
      return
    }
    if (titleTooLong || contentTooLong) {
      setError('Revisa los límites de caracteres.')
      return
    }

    const payload = { title: title.trim(), content: content.trim(), categoryId }

    if (isEdit) {
      update(
        { id: initialData.id, patch: payload },
        {
          onSuccess: () => {
            alert('Artículo actualizado ✅')
            onSuccess?.()
          },
          onError: (err) => setError(err.message || 'Error al actualizar')
        }
      )
    } else {
      create(payload, {
        onSuccess: () => {
          alert('Artículo creado ✅')
          setTitle('')
          setContent('')
          setCategoryId('')
          onSuccess?.()
        },
        onError: (err) => setError(err.message || 'Error al crear')
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="
        w-full max-w-[760px] mx-auto
        rounded-2xl border border-(--color-border-default)
        bg-(--color-bg-base) shadow-sm p-5
      "
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-(--color-text-primary)">
            {isEdit ? 'Editar artículo' : 'Crear nuevo artículo'}
          </h3>
          <p className="text-sm text-(--color-text-tertiary) mt-1">
            Campos obligatorios <span className="text-(--color-error)">*</span>
          </p>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-lg p-3 border border-(--color-error) bg-[color-mix(in_srgb,var(--color-error)_10%,transparent)]">
          <p className="text-sm text-(--color-error)">{error}</p>
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="grid gap-1 md:col-span-2">
          <span className="text-sm text-(--color-text-secondary)">
            Título <span className="text-(--color-error)">*</span>
          </span>
          <input
            placeholder="Título"
            data-testid="title-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            aria-invalid={titleTooLong}
            aria-describedby="title-help"
            className={`
              h-11 px-3 rounded-lg outline-none
              border bg-(--color-bg-muted) text-(--color-text-primary)
              ${titleTooLong
                ? 'border-(--color-error) focus:ring-2 focus:ring-(--color-error)'
                : 'border-(--color-border-default) focus:ring-2 focus:ring-(--color-brand-blue)'}
            `}
          />
          <div id="title-help" className="flex items-center justify-between">
            <span className={`text-xs ${titleTooLong ? 'text-(--color-error)' : 'text-(--color-text-tertiary)'}`}>
              Un buen título resume el contenido.
            </span>
            <span className={`text-xs ${titleTooLong ? 'text-(--color-error)' : 'text-(--color-text-tertiary)'}`}>
              {title.length}/{TITLE_MAX}
            </span>
          </div>
        </label>

        <label className="grid gap-1">
          <span className="text-sm text-(--color-text-secondary)">Categoría</span>
          <select
            value={categoryId}
            data-testid="category-select"
            onChange={(e) => setCategoryId(e.target.value)}
            disabled={loadingCats}
            className="
              h-11 px-3 rounded-lg
              border border-(--color-border-default)
              bg-(--color-bg-muted)
              text-(--color-text-primary)
              outline-none focus:ring-2 focus:ring-(--color-brand-blue)
              disabled:opacity-60
            "
          >
            <option value="">{loadingCats ? 'Cargando…' : 'Seleccionar categoría'}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <span className="text-xs text-(--color-text-tertiary)">
            Usa categorías y subcategorías para mejorar el filtrado.
          </span>
        </label>

        <div className="hidden md:block" />

        <label className="grid gap-1 md:col-span-2">
          <span className="text-sm text-(--color-text-secondary)">
            Contenido <span className="text-(--color-error)">*</span>
          </span>
          <textarea
            placeholder="Contenido"
            data-testid="content-input"
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            aria-invalid={contentTooLong}
            aria-describedby="content-help"
            className={`
              min-h-[140px] px-3 py-2 rounded-lg resize-y outline-none
              border bg-(--color-bg-muted) text-(--color-text-primary)
              ${contentTooLong
                ? 'border-(--color-error) focus:ring-2 focus:ring-(--color-error)'
                : 'border-(--color-border-default) focus:ring-2 focus:ring-(--color-brand-blue)'}
            `}
          />
          <div id="content-help" className="flex items-center justify-between">
            <span className={`text-xs ${contentTooLong ? 'text-(--color-error)' : 'text-(--color-text-tertiary)'}`}>
              Describe el artículo con claridad.
            </span>
            <span className={`text-xs ${contentTooLong ? 'text-(--color-error)' : 'text-(--color-text-tertiary)'}`}>
              {content.length}/{CONTENT_MAX}
            </span>
          </div>
        </label>
      </div>

      <div className="flex items-center justify-end gap-2 pt-5">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="
              h-10 px-4 rounded-lg text-sm font-medium
              border border-(--color-border-default)
              text-(--color-text-secondary)
              hover:bg-(--color-bg-hover) transition
            "
          >
            Cancelar
          </button>
        )}

        <button
          type="submit"
          data-testid="submit-article"
          disabled={disabled}
          className="
            inline-flex items-center justify-center h-10 px-5 rounded-lg
            bg-(--color-brand-blue) text-white
            hover:opacity-95 active:opacity-90
            disabled:opacity-60 transition
          "
        >
          {disabled ? 'Guardando…' : isEdit ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  )
}
