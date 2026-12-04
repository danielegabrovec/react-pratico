import Icona from '../Icona/Icona.jsx'
import stili from './Menu.module.css'

function Menu({ voci, attiva, alScegliere }) {
  return (
    <nav className={stili.menu} aria-label="Menu principale">
      {voci.map((voce) => (
        <button
          key={voce.verso}
          type="button"
          className={
            voce.verso === attiva ? `${stili.voce} ${stili.attiva}` : stili.voce
          }
          onClick={() => alScegliere(voce.verso)}
        >
          <Icona nome={voce.icona} />
          {voce.testo}
        </button>
      ))}
    </nav>
  )
}

export default Menu
