import { ElencoContatti, Pagina } from '../../componenti'
import { contattiIniziali } from '../../dati/contatti-iniziali.js'

function Contatti() {
  return (
    <Pagina titolo="Contatti">
      <ElencoContatti contatti={contattiIniziali} />
    </Pagina>
  )
}

export default Contatti
