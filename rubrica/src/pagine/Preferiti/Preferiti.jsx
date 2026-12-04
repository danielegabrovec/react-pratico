import { ElencoContatti, Pagina } from '../../componenti'
import { useContatti } from '../../dati/useContatti.js'

function Preferiti() {
  const { contatti } = useContatti()
  const preferiti = contatti.filter((contatto) => contatto.preferito)

  return (
    <Pagina titolo="Preferiti">
      <ElencoContatti contatti={preferiti} />
    </Pagina>
  )
}

export default Preferiti
