import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ArticlesListPage from '../features/articles/pages/ArticlesListPage'
import ArticleDetailPage from '../features/articles/pages/ArticleDetailPage'
import CategoriesPage from '../features/articles/pages/CategoriesPage'

const router = createBrowserRouter([
  { path: '/', element: <ArticlesListPage /> },
  { path: '/articles/:id', element: <ArticleDetailPage /> },
  { path: '/articles/categories', element: <CategoriesPage /> }
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
