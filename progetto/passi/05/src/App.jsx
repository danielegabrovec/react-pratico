import Bottone from './componenti/Bottone/Bottone.jsx'
import SchedaContatto from './componenti/SchedaContatto/SchedaContatto.jsx'

const anna = { nome: 'Anna', cognome: 'Bianchi', telefono: '333 000 0101' }
const marco = { nome: 'Marco', cognome: 'Conti', telefono: '333 000 0102' }

function App() {
  return (
    <main>
      <h1>La mia rubrica</h1>
      <SchedaContatto contatto={anna} />
      <SchedaContatto contatto={marco} />
      <p style={{ marginTop: 20, display: 'flex', gap: 10 }}>
        <Bottone icona="piu">Nuovo contatto</Bottone>
        <Bottone icona="cerca" variante="leggero">
          Cerca
        </Bottone>
      </p>
    </main>
  )
}

export default App
