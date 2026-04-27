import { createHashRouter, RouterProvider, Link, Outlet } from 'react-router-dom'
import Pokedex from './pages/Pokedex'
import About from './pages/About'
import PokemonDetail from './pages/PokemonDetail'

function Layout() {
  return (
    <div>
      <nav className="navbar">
        <span className="nav-logo">📖 Pokédex</span>

        <div className="nav-links">
          <Link to="/">Pokédex</Link>
          <Link to="/about">About</Link>
        </div>
      </nav>

      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}

const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Pokedex /> },
      { path: 'about', element: <About /> },
      { path: 'pokemon/:name', element: <PokemonDetail /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}