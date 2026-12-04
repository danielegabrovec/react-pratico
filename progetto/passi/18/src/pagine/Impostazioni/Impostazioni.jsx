import { Pagina, Scelta } from '../../componenti'

const temi = [
  { valore: 'sistema', testo: 'Come il computer' },
  { valore: 'chiaro', testo: 'Chiaro' },
  { valore: 'scuro', testo: 'Scuro' },
]

function Impostazioni({ tema, alCambiareTema }) {
  return (
    <Pagina titolo="Impostazioni">
      <Scelta
        titolo="Tema"
        opzioni={temi}
        valore={tema}
        alCambio={alCambiareTema}
      />
    </Pagina>
  )
}

export default Impostazioni
