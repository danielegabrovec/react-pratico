import { useState } from 'react'
import { Bottone, Campo, Pagina, Scelta } from '../../componenti'
import { leggiCopia, scaricaCopia } from '../../dati/copia.js'
import { useContatti } from '../../dati/useContatti.js'
import stili from './Impostazioni.module.css'

const temi = [
  { valore: 'sistema', testo: 'Come il computer' },
  { valore: 'chiaro', testo: 'Chiaro' },
  { valore: 'scuro', testo: 'Scuro' },
]

function Impostazioni({ tema, alCambiareTema }) {
  const { contatti, aggiungi } = useContatti()
  const [esito, setEsito] = useState('')

  async function carica(evento) {
    const [file] = evento.target.files
    if (!file) return

    try {
      const letti = await leggiCopia(file)
      let aggiunti = 0
      for (const contatto of letti) {
        if (await aggiungi(contatto)) aggiunti += 1
      }
      setEsito(`Contatti aggiunti: ${aggiunti}`)
    } catch {
      setEsito('Il file non contiene una copia della rubrica.')
    }
  }

  return (
    <Pagina titolo="Impostazioni">
      <div className={stili.sezioni}>
        <Scelta
          titolo="Tema"
          opzioni={temi}
          valore={tema}
          alCambio={alCambiareTema}
        />
        <div>
          <h2 className={stili.titolo}>Copia dei contatti</h2>
          <Bottone variante="leggero" onClick={() => scaricaCopia(contatti)}>
            Scarica una copia
          </Bottone>
        </div>
        <Campo
          etichetta="Aggiungi i contatti da una copia"
          type="file"
          accept=".json"
          onChange={carica}
        />
        <p role="status">{esito}</p>
      </div>
    </Pagina>
  )
}

export default Impostazioni
