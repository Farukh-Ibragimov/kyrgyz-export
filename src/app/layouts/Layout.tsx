import { Header } from '@modules/header/components/header/view/Header'
import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import '@shared/i18n/18n'

export const Layout = () => {
  return (
    <div className='app'>
      <Header/>
      <Suspense fallback={<div>Loading...</div>}>
        <main>
          <Outlet />
        </main>
      </Suspense>

      <footer>
        <p>2025 Kyrgyz Export</p>
      </footer>
    </div>
  )
}
