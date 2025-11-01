export function sleep(ms = 500) {
  return new Promise((res) => setTimeout(res, ms))
}

export async function maybeFail(prob = 0.1) {
  if (Math.random() < prob) {
    const err = new Error('Network error simulated')
    err.status = Math.random() < 0.5 ? 500 : 404
    throw err
  }
}
