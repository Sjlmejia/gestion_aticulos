import { sleep, maybeFail } from '../../../shared/api/http'
import { loadDb, saveDb } from './mockDb'

const PAGE_SIZE_DEFAULT = 8

export async function listArticles({ page = 1, pageSize = PAGE_SIZE_DEFAULT, q = '', categoryId } = {}) {
  await sleep(400)
  await maybeFail(0.05)
  const db = loadDb()
  let rows = db.articles

  if (q) {
    const s = q.toLowerCase()
    rows = rows.filter(a => a.title.toLowerCase().includes(s) || a.content.toLowerCase().includes(s))
  }
  if (categoryId) {
    rows = rows.filter(a => a.categoryId === categoryId || (categoryId === 'tech' && a.categoryId.startsWith('tech')))
  }

  const total = rows.length
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const start = (page - 1) * pageSize
  const items = rows.slice(start, start + pageSize)

  return { items, page, pageSize, total, pages }
}

export async function getArticle(id) {
  await sleep(300)
  await maybeFail(0.08)
  const db = loadDb()
  const found = db.articles.find(a => a.id === String(id))
  if (!found) {
    const err = new Error('Not found')
    err.status = 404
    throw err
  }
  return found
}

export async function createArticle({ title, content, categoryId }) {
  await sleep(500)
  await maybeFail(0.05)
  if (!title?.trim()) throw new Error('Título requerido')
  if (!content?.trim()) throw new Error('Contenido requerido')

  const db = loadDb()
  const now = new Date().toISOString()
  const id = String(db.articles.length ? Math.max(...db.articles.map(a => +a.id)) + 1 : 1)

  const article = { id, title, content, categoryId: categoryId || 'tech', rating: 0, createdAt: now, updatedAt: now }
  db.articles.unshift(article)
  saveDb(db)
  return article
}

export async function updateArticle(id, patch) {
  await sleep(500)
  await maybeFail(0.1)
  const db = loadDb()
  const idx = db.articles.findIndex(a => a.id === String(id))
  if (idx === -1) {
    const err = new Error('Not found')
    err.status = 404
    throw err
  }
  const now = new Date().toISOString()
  db.articles[idx] = { ...db.articles[idx], ...patch, updatedAt: now }
  saveDb(db)
  return db.articles[idx]
}
