import { Route, Routes } from 'react-router'
import { Menu } from './componenti'
import Ricette from './pagine/Ricette/Ricette.jsx'
import Spesa from './pagine/Spesa/Spesa.jsx'

const voci = [
  { testo: 'Ricette', icona: 'stella', verso: '/' },
  { testo: 'Spesa', icona: 'piu', verso: '/spesa' },
]

function App() {
  return (
    <main style={{ maxWidth: 720, padding: 20, margin: '0 auto' }}>
      <Menu voci={voci} />
      <div style={{ marginTop: 24 }}>
        <Routes>
          <Route path="/" element={<Ricette />} />
          <Route path="/spesa" element={<Spesa />} />
        </Routes>
      </div>
    </main>
  )
}

export default App
