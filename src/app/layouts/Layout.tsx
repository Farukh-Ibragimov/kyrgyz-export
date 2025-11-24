import { paths } from '@shared/constants/consts'
import { Link, Outlet } from 'react-router-dom'

export const Layout = () => {
  return (
    <div className='app'>
      <header>
        <nav>
          <Link to={paths.main}>Main </Link> | <Link to={paths.about}>About</Link> | <Link to={paths.home}>UI KITS</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>2025 Kyrgyz Export</p>
      </footer>
    </div>
  )
}
