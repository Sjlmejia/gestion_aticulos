import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ArticleDetailPage from '../pages/ArticleDetailPage'

const mockToggle = jest.fn()
const mockRate = jest.fn()
const mockCreate = jest.fn()
const mockUpdate = jest.fn()

jest.mock('../hooks/useFavorites', () => ({
  useFavorite: () => ({
    isFavorite: false,
    rating: 3,
    toggle: mockToggle,
    rate: mockRate,
  }),
}))

jest.mock('../hooks/useArticlesQuery', () => ({
  useArticleDetail: () => ({
    data: { id: '1', title: 'Artículo X', content: 'Contenido X', categoryId: '2' },
    isLoading: false,
    isError: false,
    error: null,
  }),
  useCreateArticle: () => ({ mutate: mockCreate, isPending: false }),
  useUpdateArticle: () => ({ mutate: mockUpdate, isPending: false }),
}))

jest.mock('../hooks/useCategoriesQuery', () => ({
  useCategories: () => ({
    data: [
      { id: '1', name: 'Tecnología' },
      { id: '2', name: 'Ciencia' },
    ],
    isLoading: false,
  }),
}))

function renderDetail(id = '1') {
  const qc = new QueryClient()
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={[`/articles/${id}`]}>
        <Routes>
          <Route path="/articles/:id" element={<ArticleDetailPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

beforeEach(() => {
  mockToggle.mockReset()
  mockRate.mockReset()
  mockCreate.mockReset()
  mockUpdate.mockReset()
})

test('renderiza el detalle y permite calificar', () => {
  renderDetail('1')

  expect(screen.getByText('Artículo X')).toBeInTheDocument()
  expect(screen.getByText(/categoría:/i)).toBeInTheDocument()

  fireEvent.click(screen.getByTitle(/agregar a favoritos/i))
  expect(mockToggle).toHaveBeenCalled()

  fireEvent.click(screen.getByRole('button', { name: '5' }))
  expect(mockRate).toHaveBeenCalledWith(5)
})
