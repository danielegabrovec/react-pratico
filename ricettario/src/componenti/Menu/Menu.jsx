import { NavLink } from 'react-router'
import Icona from '../Icona/Icona.jsx'
import stili from './Menu.module.css'

function Menu({ voci }) {
  return (
    <nav className={stili.menu} aria-label="Menu principale">
      {voci.map((voce) => (
        <NavLink
          key={voce.verso}
          to={voce.verso}
          className={({ isActive }) =>
            isActive ? `${stili.voce} ${stili.attiva}` : stili.voce
          }
        >
          <Icona nome={voce.icona} />
          {voce.testo}
        </NavLink>
      ))}
    </nav>
  )
}

export default Menu
