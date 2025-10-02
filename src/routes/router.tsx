import { createBrowserRouter } from 'react-router-dom'
import { HomePage } from '@pages/homePage/HomePage'
import { About } from '@pages/about/About'

export const router = () =>
  createBrowserRouter([
    { path: '/', element: <HomePage /> },
    { path: '/about', element: <About /> },
  ])
