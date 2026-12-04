import { useNavigate, useParams } from 'react-router'
import { ModuloContatto, Pagina } from '../../componenti'
import { useContatti } from '../../dati/useContatti.js'
import NonTrovata from '../NonTrovata/NonTrovata.jsx'

function Modifica() {
  const { id } = useParams()
  const { contatti, modifica } = useContatti()
  const vaiA = useNavigate()
  const contatto = contatti.find((uno) => uno.id === Number(id))

  if (!contatto) {
    return <NonTrovata />
  }

  async function salva(dati) {
    if (await modifica(contatto.id, dati)) {
      vaiA(`/contatti/${contatto.id}`)
    }
  }

  return (
    <Pagina titolo="Modifica contatto">
      <ModuloContatto
        key={contatto.id}
        iniziale={contatto}
        testoBottone="Salva modifiche"
        alSalvare={salva}
      />
    </Pagina>
  )
}

export default Modifica
