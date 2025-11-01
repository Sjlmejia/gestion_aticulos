const LS_KEY = 'articles-db-v1'

function seed() {
  const now = new Date().toISOString()
  const base = Array.from({ length: 23 }).map((_, i) => ({
    id: String(i + 1),
    title: `Artículo ${i + 1}`,
    content: `Contenido de ejemplo para el artículo ${i + 1}.`,
    categoryId: i % 5 === 0 ? 'tech/frontend' : i % 2 === 0 ? 'tech' : 'lifestyle',
    rating: Math.floor(Math.random() * 6),
    createdAt: now,
    updatedAt: now
  }))
  const data = {
    articles: base,
    categories: [
      { id: 'tech', name: 'Tecnología' },
      { id: 'tech/frontend', name: 'Frontend', parentId: 'tech' },
      { id: 'lifestyle', name: 'Estilo de vida' },
      { id: 'business', name: 'Negocios' }
    ]
  }
  localStorage.setItem(LS_KEY, JSON.stringify(data))
  return data
}

export function loadDb() {
  const raw = localStorage.getItem(LS_KEY)
  if (!raw) return seed()
  try {
    return JSON.parse(raw)
  } catch {
    return seed()
  }
}

export function saveDb(db) {
  localStorage.setItem(LS_KEY, JSON.stringify(db))
}
