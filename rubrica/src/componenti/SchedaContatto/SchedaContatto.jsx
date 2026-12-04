import { Link } from 'react-router'
import { useContatti } from '../../dati/useContatti.js'
import Avatar from '../Avatar/Avatar.jsx'
import Icona from '../Icona/Icona.jsx'
import stili from './SchedaContatto.module.css'

function SchedaContatto({ contatto }) {
  const { cambiaPreferito } = useContatti()
  const nomeIntero = `${contatto.nome} ${contatto.cognome}`

  return (
    <article className={stili.scheda}>
      <Avatar nome={contatto.nome} cognome={contatto.cognome} />
      <div className={stili.testo}>
        <h3 className={stili.nome}>
          <Link to={`/contatti/${contatto.id}`} className={stili.collegamento}>
            {nomeIntero}
          </Link>
        </h3>
        <p className={stili.telefono}>{contatto.telefono}</p>
      </div>
      <button
        type="button"
        className={stili.stella}
        aria-pressed={contatto.preferito}
        aria-label={`${nomeIntero} tra i preferiti`}
        onClick={() => cambiaPreferito(contatto.id)}
      >
        <Icona nome="stella" piena={contatto.preferito} />
      </button>
    </article>
  )
}

export default SchedaContatto
