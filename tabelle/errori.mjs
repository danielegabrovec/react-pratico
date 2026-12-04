export const intro = 'Cerca una parola del messaggio che vedi nel terminale, sullo schermo rosso di Vite o nella console del browser (F12).'

const t = { ling: 'terminale', fermo: true }
const f = { fermo: true }

export const tabelle = [
  ['Nel terminale', [
    ['running scripts is disabled', 'PowerShell blocca gli script. Usa `npm.cmd`, oppure il Prompt dei comandi.', `npm.cmd run dev`, t],
    ['Missing script: "dev"', 'Sei nella cartella sbagliata.', `cd rubrica
npm run dev`, t],
    ['Could not read package.json', 'In questa cartella non c’è un progetto. Spostati in quella giusta.', `cd rubrica`, t],
    ["'vite' is not recognized", 'Mancano i pacchetti.', `npm install`, t],
    ['Port 5173 is in use', 'Un altro server è già acceso. Vite sceglie un’altra porta: leggi l’indirizzo che stampa.', `  ➜  Local:   http://localhost:5174/`, { ling: 'testo', fermo: true }],
    ['EADDRINUSE', 'La porta del tuo server è occupata: chiudi l’altro terminale, oppure cambia porta.', `$env:PORT = 3002
npm run server`, t],
    ['ERESOLVE unable to resolve dependency tree', 'Due pacchetti chiedono versioni diverse dello stesso. Aggiorna quello più vecchio.', `npm outdated`, t],
  ]],
  ['Importazioni', [
    ['Failed to resolve import', 'Il file non è lì. Controlla percorso, maiuscole ed estensione.', `// App.jsx sta in src, Menu in src/componenti/Menu
import Menu from './componenti/Menu/Menu.jsx'`, f],
    ["does not provide an export named 'default'", 'Il file esporta con un nome: servono le graffe.', `// Sbagliato
import gruppi from './controllo.js'

// Giusto
import { gruppi } from './controllo.js'`, f],
    ["does not provide an export named 'Menu'", 'Il file ha un’esportazione predefinita: niente graffe.', `// Sbagliato
import { Menu } from './Menu.jsx'

// Giusto
import Menu from './Menu.jsx'`, f],
    ['Cannot access … before initialization', 'Due file si importano a vicenda. Dentro `componenti` usa il percorso diretto.', `// Sbagliato, dentro componenti/Menu
import { Icona } from '../index.js'

// Giusto
import Icona from '../Icona/Icona.jsx'`, f],
  ]],
  ['React: lo schermo è bianco o rosso', [
    ['Cannot read properties of undefined', 'Il dato non c’è, o non è ancora arrivato.', `// Sbagliato
<p>{contatto.nome}</p>

// Giusto
if (!contatto) return <p>Carico…</p>
return <p>{contatto.nome}</p>`, f],
    ['is not a function', 'La prop con la funzione non è stata passata, o ha un altro nome.', `// Il componente chiede alSalvare
function Modulo({ alSalvare }) { /* … */ }

// Chi lo usa deve chiamarla allo stesso modo
<Modulo alSalvare={salva} />`, f],
    ['Objects are not valid as a React child', 'Hai scritto un oggetto intero. Scegli una voce.', `// Sbagliato
<p>{contatto}</p>

// Giusto
<p>{contatto.nome}</p>`, f],
    ['Too many re-renders', 'Cambi lo stato mentre il componente si disegna.', `// Sbagliato: parte subito
<button onClick={setN(1)}>Uno</button>

// Giusto: parte al clic
<button onClick={() => setN(1)}>Uno</button>`, { fermo: true, vedi: 'c22' }],
    ['Maximum update depth exceeded', 'Un effetto cambia un valore da cui dipende, e riparte all’infinito.', `// Sbagliato
useEffect(() => { setTotale(prezzo * quanti) })

// Giusto: si calcola, senza effetto né stato
const totale = prezzo * quanti`, { fermo: true, vedi: 'c30' }],
    ['Invalid hook call', 'Un hook è fuori da un componente.', `// Sbagliato
const [n, setN] = useState(0)
function Conto() { /* … */ }

// Giusto
function Conto() {
  const [n, setN] = useState(0)
}`, f],
    ['Rendered more hooks than during the previous render', 'Un hook sta dopo un `return` o dentro un `if`.', `// Sbagliato
if (!id) return null
const [n, setN] = useState(0)

// Giusto
const [n, setN] = useState(0)
if (!id) return null`, f],
    ['Adjacent JSX elements must be wrapped', 'Il `return` ha due elementi affiancati.', `// Giusto
return (
  <>
    <h1>Titolo</h1>
    <p>Testo</p>
  </>
)`, f],
  ]],
  ['React: avvisi nella console', [
    ['Each child in a list should have a unique "key" prop', 'Manca `key` in un `map`. Va sull’elemento più esterno.', `{contatti.map((c) => <li key={c.id}>{c.nome}</li>)}`, { fermo: true, vedi: 'c26' }],
    ['without an onChange handler', 'La casella ha `value` ma non può cambiare.', `<input value={nome} onChange={(e) => setNome(e.target.value)} />`, f],
    ['changing an uncontrolled input to be controlled', 'Il valore all’inizio era `undefined`. Parti da un testo vuoto.', `// Sbagliato
const [nome, setNome] = useState()

// Giusto
const [nome, setNome] = useState('')`, f],
    ['React Hook useEffect has a missing dependency', 'L’effetto usa un valore che non è nell’elenco finale. Aggiungilo.', `useEffect(() => {
  document.title = titolo
}, [titolo])`, { fermo: true, vedi: 'c29' }],
    ['validateDOMNesting', 'Un tag non può stare dentro un altro, per esempio un `div` dentro un `p`.', `// Sbagliato
<p><div>Testo</div></p>

// Giusto
<div><p>Testo</p></div>`, f],
  ]],
  ['Rete e server', [
    ['Unexpected token \'<\', "<!doctype"', 'Aspettavi dati e hai ricevuto una pagina HTML: l’indirizzo della richiesta è sbagliato o il server è spento.', `npm run server`, t],
    ['blocked by CORS policy', 'Il server sta su un altro indirizzo e non ha dato il permesso. In sviluppo usa il proxy di Vite.', `// vite.config.js
server: { proxy: { '/api': 'http://localhost:3001' } }`, { ling: 'js', fermo: true, vedi: 'c15' }],
    ['Failed to fetch', 'Il server è spento, oppure non c’è rete.', `npm run server`, t],
    ['500 Internal Server Error', 'L’errore vero è scritto nel terminale del server.', `npm run server`, t],
  ]],
  ['Niente errori, ma non funziona', [
    ['Lo stile non arriva', 'Il file non finisce con `.module.css`, o il nome della classe è diverso.', `import stili from './Menu.module.css'

<nav className={stili.menu}>…</nav>`, f],
    ['className="[object Object]"', 'Manca il nome della classe.', `// Sbagliato
<nav className={stili}>

// Giusto
<nav className={stili.menu}>`, f],
    ['[object Promise]', 'Manca `await`.', `const contatti = await leggiContatti()`, { ling: 'js', fermo: true }],
    ['La pagina non si aggiorna', 'Hai modificato lo stato invece di copiarlo.', `// Sbagliato
contatti.push(nuovo)
setContatti(contatti)

// Giusto
setContatti([...contatti, nuovo])`, { fermo: true, vedi: 'c24' }],
    ['Il valore è quello di prima', 'Dopo `setN` la variabile `n` non cambia: il valore nuovo arriva al disegno successivo.', `setN((prima) => prima + 1)`, { fermo: true, vedi: 'c23' }],
    ['Il componente non compare', 'Il nome comincia con la minuscola, oppure manca `return`.', `// Sbagliato
function menu() { <nav>…</nav> }

// Giusto
function Menu() { return <nav>…</nav> }`, f],
    ['Compare 0 al posto di niente', 'Lo zero è falso, ma React lo scrive.', `// Sbagliato
{n && <p>{n} messaggi</p>}

// Giusto
{n > 0 && <p>{n} messaggi</p>}`, f],
    ['useEffect parte di continuo', 'Nell’elenco finale c’è un oggetto creato a ogni disegno.', `// Sbagliato
const opzioni = { gruppo }
useEffect(() => { carica(opzioni) }, [opzioni])

// Giusto
useEffect(() => { carica({ gruppo }) }, [gruppo])`, { fermo: true, vedi: 'c29' }],
    ['L’effetto parte due volte', 'In sviluppo è voluto: `StrictMode` controlla che l’effetto si spenga bene.', `useEffect(() => {
  const t = setInterval(aggiorna, 1000)
  return () => clearInterval(t)
}, [])`, { fermo: true, vedi: 'c29' }],
    ['Il modulo mostra i dati di un altro', 'React ha tenuto lo stato. Cambia `key` per ricominciare.', `<ModuloContatto key={contatto.id} iniziale={contatto} />`, { fermo: true, vedi: 'c26' }],
  ]],
]
