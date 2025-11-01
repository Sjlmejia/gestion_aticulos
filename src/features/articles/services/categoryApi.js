import { sleep } from '../../../shared/api/http'
import { loadDb } from './mockDb'

export async function listCategories() {
  await sleep(200)
  const db = loadDb()
  return db.categories
}
