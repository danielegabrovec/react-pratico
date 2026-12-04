import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { Avatar, Bottone, Finestra, Icona, Pagina } from '../../componenti'
import { useContatti } from '../../dati/useContatti.js'
import NonTrovata from '../NonTrovata/NonTrovata.jsx'
import stili from './Dettaglio.module.css'

function Dettaglio() {
  const { id } = useParams()
  const { contatti, elimina } = useContatti()
  const [chiede, setChiede] = useState(false)
  const vaiA = useNavigate()
  const contatto = contatti.find((uno) => uno.id === Number(id))

  if (!contatto) {
    return <NonTrovata />
  }

  async function conferma() {
    setChiede(false)
    if (await elimina(contatto.id)) {
      vaiA('/')
    }
  }

  const azioni = (
    <div className={stili.azioni}>
      <Bottone
        icona="matita"
        variante="leggero"
        onClick={() => vaiA(`/contatti/${contatto.id}/modifica`)}
      >
        Modifica
      </Bottone>
      <Bottone icona="cestino" variante="leggero" onClick={() => setChiede(true)}>
        Elimina
      </Bottone>
    </div>
  )

  return (
    <Pagina titolo={`${contatto.nome} ${contatto.cognome}`} azioni={azioni}>
      <div className={stili.foglio}>
        <Avatar nome={contatto.nome} cognome={contatto.cognome} misura={88} />
        <dl className={stili.dati}>
          <dt>Telefono</dt>
          <dd>
            <a className={stili.azione} href={`tel:${contatto.telefono}`}>
              <Icona nome="telefono" />
              {contatto.telefono}
            </a>
          </dd>
          {contatto.email && (
            <>
              <dt>Email</dt>
              <dd>
                <a className={stili.azione} href={`mailto:${contatto.email}`}>
                  <Icona nome="busta" />
                  {contatto.email}
                </a>
              </dd>
            </>
          )}
          <dt>Gruppo</dt>
          <dd>{contatto.gruppo}</dd>
          {contatto.note && (
            <>
              <dt>Note</dt>
              <dd>{contatto.note}</dd>
            </>
          )}
        </dl>
      </div>

      <Finestra
        aperta={chiede}
        titolo={`Eliminare ${contatto.nome}?`}
        alChiudere={() => setChiede(false)}
      >
        <p>Il contatto sparisce dalla rubrica e non si può recuperare.</p>
        <div className={stili.scelta}>
          <Bottone variante="leggero" onClick={() => setChiede(false)}>
            Annulla
          </Bottone>
          <Bottone variante="pericolo" onClick={conferma}>
            Elimina contatto
          </Bottone>
        </div>
      </Finestra>
    </Pagina>
  )
}

export default Dettaglio
