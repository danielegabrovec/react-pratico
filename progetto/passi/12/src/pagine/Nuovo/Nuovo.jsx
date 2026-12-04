import { useNavigate } from 'react-router'
import { ModuloContatto, Pagina } from '../../componenti'
import { contattoVuoto } from '../../dati/controllo.js'
import { useContatti } from '../../dati/useContatti.js'

function Nuovo() {
  const { aggiungi } = useContatti()
  const vaiA = useNavigate()

  function salva(dati) {
    const id = aggiungi(dati)
    vaiA(`/contatti/${id}`)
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
