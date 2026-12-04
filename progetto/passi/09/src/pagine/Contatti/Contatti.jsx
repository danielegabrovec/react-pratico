import { useState } from 'react'
import { CampoCerca, ElencoContatti, Pagina } from '../../componenti'
import { contattiIniziali } from '../../dati/contatti-iniziali.js'
import { filtraContatti } from '../../dati/strumenti.js'
import stili from './Contatti.module.css'

function Contatti() {
  const [testo, setTesto] = useState('')
  const trovati = filtraContatti(contattiIniziali, testo)

  return (
    <Pagina titolo="Contatti">
      <CampoCerca valore={testo} alCambio={setTesto} />
      <p className={stili.conteggio} role="status">
        {trovati.length === 1 ? '1 contatto' : `${trovati.length} contatti`}
      </p>
      <ElencoContatti contatti={trovati} />
    </Pagina>
  )
}

export default Contatti
