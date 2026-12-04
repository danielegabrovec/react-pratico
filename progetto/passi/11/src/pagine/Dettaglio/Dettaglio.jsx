import { useParams } from 'react-router'
import { Avatar, Icona, Pagina } from '../../componenti'
import { useContatti } from '../../dati/useContatti.js'
import NonTrovata from '../NonTrovata/NonTrovata.jsx'
import stili from './Dettaglio.module.css'

function Dettaglio() {
  const { id } = useParams()
  const { contatti } = useContatti()
  const contatto = contatti.find((uno) => uno.id === Number(id))

  if (!contatto) {
    return <NonTrovata />
  }

  return (
    <Pagina titolo={`${contatto.nome} ${contatto.cognome}`}>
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
    </Pagina>
  )
}

export default Dettaglio
