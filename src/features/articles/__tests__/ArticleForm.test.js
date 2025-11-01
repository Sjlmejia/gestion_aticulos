import { render, screen, fireEvent } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ArticleForm from '../components/ArticleForm'

const queryClient = new QueryClient()

const mockCreate = jest.fn()
const mockUpdate = jest.fn()

jest.mock('../hooks/useArticlesQuery', () => ({
  useCreateArticle: () => ({ mutate: mockCreate, isPending: false }),
  useUpdateArticle: () => ({ mutate: mockUpdate, isPending: false })
}))

jest.mock('../hooks/useCategoriesQuery', () => ({
  useCategories: () => ({
    data: [{ id: '1', name: 'Tecnología' }, { id: '2', name: 'Ciencia' }],
    isLoading: false
  })
}))

function renderForm(props) {
  return render(
    <QueryClientProvider client={queryClient}>
      <ArticleForm {...props} />
    </QueryClientProvider>
  )
}

beforeEach(() => {
  mockCreate.mockReset()
  mockUpdate.mockReset()
})

test('muestra error si se envía vacío', () => {
  renderForm()
  fireEvent.click(screen.getByRole('button', { name: /crear/i }))
  expect(screen.getByText(/debes ingresar/i)).toBeInTheDocument()
})

test('crea artículo cuando los campos son válidos', () => {
  renderForm()

  fireEvent.change(screen.getByPlaceholderText(/título/i), {
    target: { value: 'Nuevo artículo' }
  })
  fireEvent.change(screen.getByPlaceholderText(/contenido/i), {
    target: { value: 'Contenido de prueba' }
  })
  fireEvent.change(screen.getByDisplayValue('Seleccionar categoría'), {
    target: { value: '1' }
  })

  fireEvent.click(screen.getByRole('button', { name: /crear/i }))
  expect(mockCreate).toHaveBeenCalledWith(
    { title: 'Nuevo artículo', content: 'Contenido de prueba', categoryId: '1' },
    expect.any(Object)
  )
})

test('actualiza artículo en modo edición', () => {
  renderForm({
    initialData: { id: '99', title: 'T', content: 'C', categoryId: '2' }
  })

  fireEvent.change(screen.getByPlaceholderText(/título/i), {
    target: { value: 'Editado' }
  })
  fireEvent.click(screen.getByRole('button', { name: /actualizar/i }))

  expect(mockUpdate).toHaveBeenCalledWith(
    { id: '99', patch: { title: 'Editado', content: 'C', categoryId: '2' } },
    expect.any(Object)
  )
})
