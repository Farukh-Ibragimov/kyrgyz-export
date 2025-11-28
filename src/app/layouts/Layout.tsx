import { Header } from '@modules/header'
import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import '@shared/i18n/18n'
import { Footer } from '@modules/footer/view/Footer'

export const Layout = () => {
  return (
    <div className='app'>
      <Header/>
      <Suspense fallback={<div>Loading...</div>}>
        <main>
          <Outlet />
        </main>
      </Suspense>

      <Footer/>
    </div>
  )
}
