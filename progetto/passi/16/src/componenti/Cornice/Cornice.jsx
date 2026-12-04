import { Outlet } from 'react-router'
import { useContatti } from '../../dati/useContatti.js'
import Avviso from '../Avviso/Avviso.jsx'
import Menu from '../Menu/Menu.jsx'
import stili from './Cornice.module.css'

const voci = [
  { testo: 'Contatti', icona: 'persone', verso: '/' },
  { testo: 'Preferiti', icona: 'stella', verso: '/preferiti' },
  { testo: 'Nuovo', icona: 'piu', verso: '/nuovo' },
  { testo: 'Impostazioni', icona: 'regola', verso: '/impostazioni' },
]

function Cornice() {
  const { caricato, errore } = useContatti()

  return (
    <>
      <header className={stili.testata}>
        <p className={stili.marchio}>Rubrica</p>
        <Menu voci={voci} />
      </header>
      <main className={stili.contenuto}>
        {errore && <Avviso>{errore}</Avviso>}
        {caricato ? <Outlet /> : <p>Carico i contatti…</p>}
      </main>
    </>
  )
}

export default Cornice
