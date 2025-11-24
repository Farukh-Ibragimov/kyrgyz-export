import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@app/layouts/Layout'
import { HomePage } from '@pages/homePage/HomePage'
import { About } from '@pages/about/About'
import { paths } from '@shared/constants/consts'
import { MainPage } from '@pages/mainPage/mainPage'

export const router = () =>
  createBrowserRouter([
    { path: '/', element: <Layout />, children: [
      {
        path: paths.main,
        element: <MainPage />
      },
      {
        path: paths.about,
        element: <About />
      },
      {
        path: paths.home,
        element: <HomePage />
      }
    ] },
  ])