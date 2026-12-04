import { Route, Routes } from 'react-router'
import { Cornice } from './componenti'
import Contatti from './pagine/Contatti/Contatti.jsx'
import Dettaglio from './pagine/Dettaglio/Dettaglio.jsx'
import Impostazioni from './pagine/Impostazioni/Impostazioni.jsx'
import Modifica from './pagine/Modifica/Modifica.jsx'
import NonTrovata from './pagine/NonTrovata/NonTrovata.jsx'
import Nuovo from './pagine/Nuovo/Nuovo.jsx'
import Preferiti from './pagine/Preferiti/Preferiti.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Cornice />}>
        <Route path="/" element={<Contatti />} />
        <Route path="/contatti/:id" element={<Dettaglio />} />
        <Route path="/contatti/:id/modifica" element={<Modifica />} />
        <Route path="/preferiti" element={<Preferiti />} />
        <Route path="/nuovo" element={<Nuovo />} />
        <Route path="/impostazioni" element={<Impostazioni />} />
        <Route path="*" element={<NonTrovata />} />
      </Route>
    </Routes>
  )
}

export default App
