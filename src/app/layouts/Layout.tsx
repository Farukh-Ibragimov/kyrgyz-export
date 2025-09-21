import { Outlet, Link } from 'react-router-dom'

export const Layout = () => {
  return (
    <div className='app'>
      <header>
        <nav>
          <Link to='/'>Home</Link> | <Link to='/about'>About</Link>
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