import Icona from '../Icona/Icona.jsx'
import stili from './Bottone.module.css'

function Bottone({ children, icona, variante = 'pieno', ...resto }) {
  return (
    <button
      type="button"
      className={`${stili.bottone} ${stili[variante]}`}
      {...resto}
    >
      {icona && <Icona nome={icona} />}
      {children}
    </button>
  )
}

export default Bottone
