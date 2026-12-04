import { useState } from 'react'
import { controllaContatto, gruppi } from '../../dati/controllo.js'
import Bottone from '../Bottone/Bottone.jsx'
import Campo from '../Campo/Campo.jsx'
import stili from './ModuloContatto.module.css'

function ModuloContatto({ iniziale, testoBottone, alSalvare }) {
  const [dati, setDati] = useState(iniziale)
  const [errori, setErrori] = useState({})

  function cambia(evento) {
    const { name, value } = evento.target
    setDati({ ...dati, [name]: value })
  }

  function invia(evento) {
    evento.preventDefault()
    const trovati = controllaContatto(dati)
    setErrori(trovati)

    if (Object.keys(trovati).length === 0) {
      alSalvare(dati)
    }
  }

  return (
    <form className={stili.modulo} onSubmit={invia} noValidate>
      <div className={stili.coppia}>
        <Campo etichetta="Nome" name="nome" value={dati.nome} onChange={cambia} errore={errori.nome} />
        <Campo etichetta="Cognome" name="cognome" value={dati.cognome} onChange={cambia} />
      </div>
      <Campo etichetta="Telefono" name="telefono" type="tel" value={dati.telefono} onChange={cambia} errore={errori.telefono} />
      <Campo etichetta="Email" name="email" type="email" value={dati.email} onChange={cambia} errore={errori.email} />
      <Campo etichetta="Gruppo" name="gruppo" come="select" value={dati.gruppo} onChange={cambia}>
        {gruppi.map((gruppo) => (
          <option key={gruppo}>{gruppo}</option>
        ))}
      </Campo>
      <Campo etichetta="Note" name="note" come="textarea" rows="3" value={dati.note} onChange={cambia} />
      <div>
        <Bottone type="submit">{testoBottone}</Bottone>
      </div>
    </form>
  )
}

export default ModuloContatto
