import { useNavigate } from 'react-router'
import { ModuloContatto, Pagina } from '../../componenti'
import { contattoVuoto } from '../../dati/controllo.js'
import { useContatti } from '../../dati/useContatti.js'

function Nuovo() {
  const { aggiungi } = useContatti()
  const vaiA = useNavigate()

  async function salva(dati) {
    if (await aggiungi(dati)) {
      vaiA('/')
    }
  }

  return (
    <Pagina titolo="Nuovo contatto">
      <ModuloContatto
        iniziale={contattoVuoto}
        testoBottone="Aggiungi contatto"
        alSalvare={salva}
      />
    </Pagina>
  )
}

export default Nuovo
