import SchedaContatto from './componenti/SchedaContatto/SchedaContatto.jsx'

function App() {
  const titolo = 'La mia rubrica'

  return (
    <main>
      <h1>{titolo}</h1>
      <SchedaContatto />
      <SchedaContatto />
    </main>
  )
}

export default App
