import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import HomePage from './pages/home/HomePage'

const App = () => (
  <Router>
    <Layout>
      <Routes>
        <Route
          path='/'
          element={<HomePage />}
        />
      </Routes>
    </Layout>
  </Router>
)

export default App