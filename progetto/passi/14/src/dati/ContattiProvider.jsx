import { ContattiContext } from './ContattiContext.js'
import { contattiIniziali } from './contatti-iniziali.js'
import { useStatoSalvato } from './useStatoSalvato.js'

function ContattiProvider({ children }) {
  const [contatti, setContatti] = useStatoSalvato('rubrica', contattiIniziali)

  function aggiungi(dati) {
    const nuovo = { ...dati, id: Date.now() }
    setContatti((attuali) => [...attuali, nuovo])
    return nuovo.id
  }

  function modifica(id, dati) {
    setContatti((attuali) =>
      attuali.map((contatto) =>
        contatto.id === id ? { ...contatto, ...dati } : contatto,
      ),
    )
  }

  function elimina(id) {
    setContatti((attuali) => attuali.filter((contatto) => contatto.id !== id))
  }

  function cambiaPreferito(id) {
    const contatto = contatti.find((uno) => uno.id === id)
    modifica(id, { preferito: !contatto.preferito })
  }

  return (
    <ContattiContext
      value={{ contatti, aggiungi, modifica, elimina, cambiaPreferito }}
    >
      {children}
    </ContattiContext>
  )
}

export default ContattiProvider
