import { Header } from '@modules/header/components'
import { useScrollTop } from '@utils/hooks/useScrollToTop'
import { Outlet } from 'react-router-dom'

export const Layout = () => {
  useScrollTop()
  
  return (
    <>
      <Header/>
      <Outlet />
    </>
  )
}
