import Router from 'preact-router'
import { Nav } from './components/Nav'
import { Home } from './pages/Home'
import { Sobre } from './pages/Sobre'

export function App() {
  return (
    <div class="bg-base-200 min-h-svh">
      <Nav />
      <main class="mx-auto max-w-5xl p-6">
        <Router>
          <Home path="/" />
          <Sobre path="/sobre" />
        </Router>
      </main>
    </div>
  )
}
