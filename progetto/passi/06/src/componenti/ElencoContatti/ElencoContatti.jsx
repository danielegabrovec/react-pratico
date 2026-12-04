import SchedaContatto from '../SchedaContatto/SchedaContatto.jsx'
import stili from './ElencoContatti.module.css'

function ElencoContatti({ contatti }) {
  if (contatti.length === 0) {
    return <p className={stili.vuoto}>Nessun contatto da mostrare.</p>
  }

  return (
    <ul className={stili.elenco}>
      {contatti.map((contatto) => (
        <li key={contatto.id}>
          <SchedaContatto contatto={contatto} />
        </li>
      ))}
    </ul>
  )
}

export default ElencoContatti
