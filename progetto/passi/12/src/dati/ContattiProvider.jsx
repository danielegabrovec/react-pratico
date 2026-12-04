import { useState } from 'react'
import { ContattiContext } from './ContattiContext.js'
import { contattiIniziali } from './contatti-iniziali.js'

function ContattiProvider({ children }) {
  const [contatti, setContatti] = useState(contattiIniziali)

  function aggiungi(dati) {
    const nuovo = { ...dati, id: Date.now() }
    setContatti((attuali) => [...attuali, nuovo])
    return nuovo.id
  }

  function cambiaPreferito(id) {
    setContatti((attuali) =>
      attuali.map((contatto) =>
        contatto.id === id
          ? { ...contatto, preferito: !contatto.preferito }
          : contatto,
      ),
    )
  }

  return (
    <ContattiContext value={{ contatti, aggiungi, cambiaPreferito }}>
      {children}
    </ContattiContext>
  )
}

export default ContattiProvider
