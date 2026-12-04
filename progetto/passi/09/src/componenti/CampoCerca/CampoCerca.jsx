import Icona from '../Icona/Icona.jsx'
import stili from './CampoCerca.module.css'

function CampoCerca({ valore, alCambio }) {
  return (
    <label className={stili.cerca}>
      <Icona nome="cerca" />
      <input
        className={stili.campo}
        type="search"
        placeholder="Cerca per nome o numero"
        aria-label="Cerca un contatto"
        value={valore}
        onChange={(evento) => alCambio(evento.target.value)}
      />
    </label>
  )
}

export default CampoCerca
