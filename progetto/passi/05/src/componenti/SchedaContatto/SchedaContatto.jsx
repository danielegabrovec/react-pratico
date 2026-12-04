import Avatar from '../Avatar/Avatar.jsx'
import stili from './SchedaContatto.module.css'

function SchedaContatto({ contatto }) {
  return (
    <article className={stili.scheda}>
      <Avatar nome={contatto.nome} cognome={contatto.cognome} />
      <div>
        <h2 className={stili.nome}>
          {contatto.nome} {contatto.cognome}
        </h2>
        <p className={stili.telefono}>{contatto.telefono}</p>
      </div>
    </article>
  )
}

export default SchedaContatto
