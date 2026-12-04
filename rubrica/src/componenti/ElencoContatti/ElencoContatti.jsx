import { dividiPerLettera } from '../../dati/strumenti.js'
import SchedaContatto from '../SchedaContatto/SchedaContatto.jsx'
import stili from './ElencoContatti.module.css'

function ElencoContatti({ contatti }) {
  if (contatti.length === 0) {
    return <p className={stili.vuoto}>Nessun contatto da mostrare.</p>
  }

  const gruppi = dividiPerLettera(contatti)

  function vaiALettera(lettera) {
    document.getElementById(`lettera-${lettera}`).scrollIntoView()
  }

  return (
    <div className={stili.rubrica}>
      <div className={stili.gruppi}>
        {gruppi.map(([lettera, persone]) => (
          <section key={lettera} id={`lettera-${lettera}`}>
            <h2 className={stili.lettera}>{lettera}</h2>
            <ul className={stili.elenco}>
              {persone.map((contatto) => (
                <li key={contatto.id}>
                  <SchedaContatto contatto={contatto} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className={stili.linguette}>
        {gruppi.map(([lettera]) => (
          <button
            key={lettera}
            type="button"
            className={stili.linguetta}
            aria-label={`Vai alla lettera ${lettera}`}
            onClick={() => vaiALettera(lettera)}
          >
            {lettera}
          </button>
        ))}
      </div>
    </div>
  )
}

export default ElencoContatti
