const KEY = 'articles-ui'

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return undefined
    return JSON.parse(raw)
  } catch (e) {
    console.warn('loadState error', e)
    return undefined
  }
}

export function saveState(partial) {
  try {
    const prev = loadState() || {}
    const next = { ...prev, ...partial }
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch (e) {
    console.warn('saveState error', e)
  }
}
