import { ElencoContatti, Pagina } from '../../componenti'
import { contattiIniziali } from '../../dati/contatti-iniziali.js'

function Preferiti() {
  const preferiti = contattiIniziali.filter((contatto) => contatto.preferito)

  return (
    <Pagina titolo="Preferiti">
      <ElencoContatti contatti={preferiti} />
    </Pagina>
  )
}

export default Preferiti
