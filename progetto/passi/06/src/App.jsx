import ElencoContatti from './componenti/ElencoContatti/ElencoContatti.jsx'
import { contattiIniziali } from './dati/contatti-iniziali.js'

function App() {
  return (
    <main>
      <h1>La mia rubrica</h1>
      <p>{contattiIniziali.length} contatti</p>
      <ElencoContatti contatti={contattiIniziali} />
    </main>
  )
}

export default App
