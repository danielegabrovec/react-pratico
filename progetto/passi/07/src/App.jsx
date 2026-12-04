import { useState } from 'react'
import { ElencoContatti, Menu } from './componenti'
import { contattiIniziali } from './dati/contatti-iniziali.js'

const voci = [
  { testo: 'Contatti', icona: 'persone', verso: 'contatti' },
  { testo: 'Preferiti', icona: 'stella', verso: 'preferiti' },
]

function App() {
  const [pagina, setPagina] = useState('contatti')
  const preferiti = contattiIniziali.filter((contatto) => contatto.preferito)

  return (
    <>
      <Menu voci={voci} attiva={pagina} alScegliere={setPagina} />
      <main>
        {pagina === 'contatti' && <ElencoContatti contatti={contattiIniziali} />}
        {pagina === 'preferiti' && <ElencoContatti contatti={preferiti} />}
      </main>
    </>
  )
}

export default App
