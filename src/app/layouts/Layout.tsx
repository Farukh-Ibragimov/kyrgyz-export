import { Outlet, Link } from 'react-router-dom'
import { paths } from '@shared/constants/consts'

export const Layout = () => {
  return (
    <div className='app'>
      <header>
        <nav>
          <Link to={paths.home}>Home</Link> | <Link to={paths.about}>About</Link>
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