import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@app/layouts/Layout'
import { HomePage } from '@pages/homePage/HomePage'
import { About } from '@pages/about/About'
import { paths } from '@shared/constants/consts'

export const router = () =>
  createBrowserRouter([
    { path: '/', element: <Layout />, children: [
      {
        path: paths.home,
        element: <HomePage />
      },
      {
        path: paths.about,
        element: <About />
      }
    ] },
  ])