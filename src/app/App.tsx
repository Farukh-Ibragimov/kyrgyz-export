import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from '@app/layouts/Layout'
import { About } from '@pages/about/About'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [ 
      { path: 'about', element: <About /> },
    ],
  },
])

export const App = () => {
  return <RouterProvider router={router} />
}