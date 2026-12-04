import { useState } from 'react'
import { ContattiContext } from './ContattiContext.js'
import { contattiIniziali } from './contatti-iniziali.js'

function ContattiProvider({ children }) {
  const [contatti, setContatti] = useState(contattiIniziali)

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
    <ContattiContext value={{ contatti, cambiaPreferito }}>
      {children}
    </ContattiContext>
  )
}

export default ContattiProvider
