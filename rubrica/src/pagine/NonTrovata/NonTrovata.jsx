import { Link } from 'react-router'
import { Pagina } from '../../componenti'

function NonTrovata() {
  return (
    <Pagina titolo="Questa pagina non c’è">
      <p>
        L’indirizzo non corrisponde a nessuna pagina.{' '}
        <Link to="/">Torna ai contatti</Link>
      </p>
    </Pagina>
  )
}

export default NonTrovata
