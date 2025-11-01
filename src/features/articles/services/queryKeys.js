export const qk = {
  articles: {
    root: ['articles'],
    list: (params) => ['articles', 'list', params],
    detail: (id) => ['articles', 'detail', String(id)]
  },
  categories: ['categories']
}
