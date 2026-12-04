import { useState } from 'react'
import { CampoCerca, ElencoContatti, Pagina } from '../../componenti'
import { filtraContatti } from '../../dati/strumenti.js'
import { useContatti } from '../../dati/useContatti.js'
import stili from './Contatti.module.css'

function Contatti() {
  const { contatti } = useContatti()
  const [testo, setTesto] = useState('')
  const trovati = filtraContatti(contatti, testo)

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
