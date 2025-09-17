import { ReactNode } from 'react'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className='app-layout'>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export default Layout