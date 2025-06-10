import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@app/layout/Layout'
import { appRouters } from '@utils/constats/constats'
import * as Pages from '@pages/index'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: appRouters.main,
        element: <Pages.HomePage />,
      },
    ],
  },
])
