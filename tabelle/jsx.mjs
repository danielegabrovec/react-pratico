export const intro = 'Gli esempi con un risultato sono componenti completi: puoi modificarli qui e copiarli in un file `.jsx`.'

export const tabelle = [
  ['Ricette pronte', [
    ['Elenco con ricerca', 'Filtra mentre scrivi.', `import { useState } from 'react'

const nomi = ['Anna', 'Marco', 'Sara', 'Luca']

export default function Ricerca() {
  const [testo, setTesto] = useState('')
  const trovati = nomi.filter((n) => n.toLowerCase().includes(testo.toLowerCase()))

  return (
    <>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} placeholder="Cerca" />
      <ul>
        {trovati.map((n) => <li key={n}>{n}</li>)}
      </ul>
      {trovati.length === 0 && <p>Nessun risultato.</p>}
    </>
  )
}`, { cerca: 'filtrare cercare', vedi: 'c09' }],
    ['Elenco da modificare', 'Aggiunge e toglie voci.', `import { useState } from 'react'

export default function Spesa() {
  const [voci, setVoci] = useState([{ id: 1, testo: 'Pane' }])
  const [testo, setTesto] = useState('')

  function aggiungi(evento) {
    evento.preventDefault()
    if (!testo.trim()) return
    setVoci([...voci, { id: crypto.randomUUID(), testo }])
    setTesto('')
  }

  return (
    <form onSubmit={aggiungi}>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} aria-label="Voce nuova" />
      <button>Aggiungi</button>
      <ul>
        {voci.map((v) => (
          <li key={v.id}>
            {v.testo}{' '}
            <button type="button" onClick={() => setVoci(voci.filter((x) => x.id !== v.id))}>Togli</button>
          </li>
        ))}
      </ul>
    </form>
  )
}`, { cerca: 'todo aggiungere eliminare lista', vedi: 'c24' }],
    ['Modulo con controllo', 'Segnala gli errori sotto le caselle.', `import { useState } from 'react'

export default function Iscrizione() {
  const [dati, setDati] = useState({ nome: '', email: '' })
  const [errori, setErrori] = useState({})
  const cambia = (e) => setDati({ ...dati, [e.target.name]: e.target.value })

  function invia(evento) {
    evento.preventDefault()
    const nuovi = {}
    if (!dati.nome.trim()) nuovi.nome = 'Scrivi il nome.'
    if (!dati.email.includes('@')) nuovi.email = 'Manca la chiocciola.'
    setErrori(nuovi)
  }

  return (
    <form onSubmit={invia} noValidate>
      {['nome', 'email'].map((campo) => (
        <p key={campo}>
          <label>{campo} <input name={campo} value={dati[campo]} onChange={cambia} aria-invalid={Boolean(errori[campo])} /></label>
          {errori[campo] && <strong role="alert"> {errori[campo]}</strong>}
        </p>
      ))}
      <button>Invia</button>
    </form>
  )
}`, { cerca: 'form validazione', vedi: 'c12' }],
    ['Finestra di conferma', 'Usa il tag `dialog` del browser.', `import { useRef } from 'react'

export default function Elimina() {
  const finestra = useRef(null)

  return (
    <>
      <button onClick={() => finestra.current.showModal()}>Elimina…</button>
      <dialog ref={finestra}>
        <p>Eliminare il contatto?</p>
        <form method="dialog">
          <button>Annulla</button>
          <button onClick={() => console.log('eliminato')}>Elimina</button>
        </form>
      </dialog>
    </>
  )
}`, { alto: 220, cerca: 'modale popup dialog', vedi: 'c13' }],
    ['Schede', 'Mostra un pannello alla volta.', `import { useState } from 'react'

const schede = { Dati: 'Nome e telefono', Note: 'Nessuna nota' }

export default function Schede() {
  const [scelta, setScelta] = useState('Dati')

  return (
    <>
      <div role="tablist">
        {Object.keys(schede).map((nome) => (
          <button key={nome} role="tab" aria-selected={nome === scelta} onClick={() => setScelta(nome)}>
            {nome}
          </button>
        ))}
      </div>
      <p role="tabpanel">{schede[scelta]}</p>
    </>
  )
}`, { cerca: 'tab linguette' }],
    ['Apri e chiudi', 'Mostra o nasconde un pezzo di pagina.', `import { useState } from 'react'

export default function Dettagli() {
  const [aperto, setAperto] = useState(false)

  return (
    <>
      <button aria-expanded={aperto} onClick={() => setAperto(!aperto)}>
        {aperto ? 'Nascondi' : 'Mostra'}
      </button>
      {aperto && <p>Ecco i dettagli.</p>}
    </>
  )
}`, { cerca: 'mostrare nascondere toggle accordion' }],
    ['Carica dati', 'Attesa, errore e risultato.', `import { useEffect, useState } from 'react'

export default function Contatti() {
  const [dati, setDati] = useState(null)
  const [errore, setErrore] = useState('')

  useEffect(() => {
    let attivo = true
    fetch('/api/contatti')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(\`Errore \${r.status}\`))))
      .then((d) => attivo && setDati(d))
      .catch((e) => attivo && setErrore(e.message))
    return () => { attivo = false }
  }, [])

  if (errore) return <p role="alert">{errore}</p>
  if (!dati) return <p>Carico…</p>
  return <p>Contatti ricevuti: {dati.length}</p>
}`, { cerca: 'fetch server api caricamento', vedi: 'c31' }],
    ['Tema chiaro e scuro', 'Cambia un attributo su `html`: al resto pensa il CSS.', `import { useEffect, useState } from 'react'

export default function Tema() {
  const [scuro, setScuro] = useState(false)

  useEffect(() => {
    document.documentElement.style.colorScheme = scuro ? 'dark' : 'light'
  }, [scuro])

  return <button onClick={() => setScuro(!scuro)}>Tema {scuro ? 'chiaro' : 'scuro'}</button>
}`, { vedi: 'c18' }],
    ['Conto alla rovescia', 'Un orologio che si spegne da solo.', `import { useEffect, useState } from 'react'

export default function Conto() {
  const [secondi, setSecondi] = useState(10)

  useEffect(() => {
    if (secondi === 0) return
    const t = setTimeout(() => setSecondi(secondi - 1), 1000)
    return () => clearTimeout(t)
  }, [secondi])

  return <p>{secondi === 0 ? 'Tempo scaduto' : secondi}</p>
}`, { cerca: 'timer orologio', vedi: 'c29' }],
    ['Anteprima di un’immagine', 'Mostra il file scelto, senza inviarlo.', `import { useState } from 'react'

export default function Foto() {
  const [indirizzo, setIndirizzo] = useState('')

  function scegli(evento) {
    const file = evento.target.files[0]
    if (indirizzo) URL.revokeObjectURL(indirizzo)
    setIndirizzo(file ? URL.createObjectURL(file) : '')
  }

  return (
    <>
      <input type="file" accept="image/*" onChange={scegli} />
      {indirizzo && <img src={indirizzo} alt="Anteprima" width="160" />}
    </>
  )
}`, { cerca: 'file upload caricare' }],
    ['Tabella ordinabile', 'Premi un’intestazione per ordinare.', `import { useState } from 'react'

const righe = [{ nome: 'Zoe', eta: 25 }, { nome: 'Anna', eta: 41 }, { nome: 'Marco', eta: 33 }]

export default function Tabella() {
  const [campo, setCampo] = useState('nome')
  const ordinate = righe.toSorted((a, b) => (a[campo] > b[campo] ? 1 : -1))

  return (
    <table>
      <thead>
        <tr>
          {['nome', 'eta'].map((c) => (
            <th key={c} aria-sort={c === campo ? 'ascending' : undefined}>
              <button onClick={() => setCampo(c)}>{c}</button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ordinate.map((r) => <tr key={r.nome}><td>{r.nome}</td><td>{r.eta}</td></tr>)}
      </tbody>
    </table>
  )
}`, { cerca: 'ordinare sort colonne' }],
  ]],
  ['Scrivere JSX', [
    ['{ espressione }', 'Le graffe aprono il JavaScript.', `export default function Saluto() {
  const nome = 'Anna'
  return <p>Ciao {nome.toUpperCase()}, {2 + 1} messaggi</p>
}`],
    ['condizione && …', 'Mostra solo se è vero. Con i numeri scrivi `n > 0 &&`.', `export default function Messaggi({ quanti = 3 }) {
  return <p>Posta {quanti > 0 && <strong>({quanti})</strong>}</p>
}`, { cerca: 'if mostrare condizione' }],
    ['condizione ? … : …', 'Mostra una cosa oppure l’altra.', `export default function Stato({ aperto = true }) {
  return <p>{aperto ? 'Aperto' : 'Chiuso'}</p>
}`, { cerca: 'if else' }],
    ['.map() e key', 'Un elemento per ogni valore. `key` è il suo nome unico.', `const contatti = [{ id: 1, nome: 'Anna' }, { id: 2, nome: 'Marco' }]

export default function Elenco() {
  return (
    <ul>
      {contatti.map((c) => <li key={c.id}>{c.nome}</li>)}
    </ul>
  )
}`, { cerca: 'lista ciclo', vedi: 'c06' }],
    ['<>…</>', 'Raggruppa senza aggiungere un tag.', `export default function Voci() {
  return (
    <>
      <p>Primo</p>
      <p>Secondo</p>
    </>
  )
}`, { cerca: 'frammento fragment' }],
    ['<Fragment key>', 'Un gruppo dentro un `map` ha bisogno di `key`.', `import { Fragment } from 'react'

const dati = { Nome: 'Anna', Telefono: '333 000 0101' }

export default function Scheda() {
  return (
    <dl>
      {Object.entries(dati).map(([voce, valore]) => (
        <Fragment key={voce}><dt>{voce}</dt><dd>{valore}</dd></Fragment>
      ))}
    </dl>
  )
}`],
    ['commento', 'Si scrive tra graffe.', `<div>
  {/* Questo non si vede */}
</div>`],
    ['spazio tra due elementi', 'A capo lo spazio sparisce: così resta.', `<p>
  <strong>Nome</strong>{' '}
  <span>Anna</span>
</p>`],
  ]],
  ['Da HTML a JSX', [
    ['class', 'Diventa `className`.', `<p className="nota">Testo</p>`],
    ['for', 'Diventa `htmlFor`.', `<label htmlFor="nome">Nome</label>`],
    ['onclick', 'Diventa `onClick`, con una funzione e non un testo.', `<button onClick={salva}>Salva</button>`],
    ['tabindex, maxlength', 'Le parole unite prendono la maiuscola.', `<input tabIndex="0" maxLength="20" />`],
    ['stroke-width', 'Negli SVG il trattino sparisce.', `<path strokeWidth="2" />`],
    ['aria-label, data-id', 'Questi invece tengono il trattino.', `<button aria-label="Chiudi" data-id="3" />`],
    ['<img> e <br>', 'Ogni tag va chiuso.', `<img src={foto} alt="" />`],
    ['style="…"', 'Diventa un oggetto, con i nomi senza trattino.', `<p style={{ marginTop: 12, fontWeight: 700 }}>Testo</p>`],
  ]],
  ['Componenti', [
    ['props', 'I valori che un componente riceve.', `function Saluto({ nome }) {
  return <p>Ciao {nome}</p>
}

export default function App() {
  return <Saluto nome="Anna" />
}`, { vedi: 'c05' }],
    ['children', 'Ciò che sta tra apertura e chiusura del componente.', `function Riquadro({ titolo, children }) {
  return <section><h3>{titolo}</h3>{children}</section>
}

export default function App() {
  return <Riquadro titolo="Note"><p>Testo</p></Riquadro>
}`, { vedi: 'c33' }],
    ['valore predefinito', 'Il valore da usare se la prop non arriva.', `function Avatar({ misura = 46 }) {
  return <span style={{ width: misura }} />
}`],
    ['...resto', 'Passa al tag tutte le altre props.', `function Bottone({ variante = 'pieno', ...resto }) {
  return <button className={variante} {...resto} />
}`],
    ['funzione come prop', 'Il figlio avvisa il genitore.', `function Voce({ nome, alScegliere }) {
  return <button onClick={() => alScegliere(nome)}>{nome}</button>
}

export default function App() {
  return <Voce nome="Anna" alScegliere={(n) => console.log('scelto', n)} />
}`, { cerca: 'callback evento genitore' }],
    ['componente scelto da una variabile', 'Il nome deve avere la maiuscola.', `export default function Titolo({ livello = 3 }) {
  const Tag = \`h\${livello}\`
  return <Tag>Titolo</Tag>
}`],
    ['ref come prop', 'Dà al genitore l’elemento vero.', `import { useRef } from 'react'

function Casella({ ref, ...resto }) {
  return <input ref={ref} {...resto} />
}

export default function App() {
  const casella = useRef(null)
  return (
    <>
      <Casella ref={casella} />
      <button onClick={() => casella.current.focus()}>Scrivi qui</button>
    </>
  )
}`, { cerca: 'forwardref', vedi: 'c32' }],
    ['Hook personale', 'Una funzione tua che comincia con `use` e usa altri hook.', `import { useState } from 'react'

function useInterruttore(iniziale = false) {
  const [acceso, setAcceso] = useState(iniziale)
  return [acceso, () => setAcceso((a) => !a)]
}

export default function Luce() {
  const [accesa, cambia] = useInterruttore()
  return <button onClick={cambia}>{accesa ? 'Accesa' : 'Spenta'}</button>
}`, { cerca: 'custom hook', vedi: 'c34' }],
  ]],
  ['Hook di ogni giorno', [
    ['useState', 'Conserva un valore tra un disegno e l’altro. Restituisce il valore e la funzione per cambiarlo.', `import { useState } from 'react'

export default function Contatore() {
  const [n, setN] = useState(0)
  return <button onClick={() => setN((prima) => prima + 1)}>Premuto {n} volte</button>
}`, { vedi: 'c23' }],
    ['useEffect', 'Collega il componente a qualcosa fuori da React. L’elenco finale contiene i valori che l’effetto usa.', `import { useEffect, useState } from 'react'

export default function Larghezza() {
  const [larga, setLarga] = useState(innerWidth)

  useEffect(() => {
    const misura = () => setLarga(innerWidth)
    addEventListener('resize', misura)
    return () => removeEventListener('resize', misura)
  }, [])

  return <p>Finestra larga {larga} pixel</p>
}`, { vedi: 'c29' }],
    ['useRef', 'Tiene un elemento della pagina, o un valore che non fa ridisegnare.', `import { useRef } from 'react'

export default function Cerca() {
  const casella = useRef(null)
  return (
    <>
      <input ref={casella} />
      <button onClick={() => casella.current.focus()}>Cerca</button>
    </>
  )
}`, { vedi: 'c32' }],
    ['useContext', 'Legge i dati offerti da un contesto più in alto.', `import { createContext, useContext } from 'react'

const Tema = createContext('chiaro')

function Testo() {
  return <p>Tema: {useContext(Tema)}</p>
}

export default function App() {
  return <Tema value="scuro"><Testo /></Tema>
}`, { vedi: 'c28' }],
    ['createContext', 'Crea un contesto, cioè il canale per condividere dati.', `import { createContext } from 'react'

export const TemaContext = createContext('chiaro')`, { vedi: 'c28' }],
    ['useReducer', 'Come `useState`, ma raccoglie tutte le modifiche in una funzione.', `import { useReducer } from 'react'

function riduci(quanti, azione) {
  if (azione.tipo === 'aggiungi') return quanti + azione.n
  if (azione.tipo === 'azzera') return 0
  throw new Error(\`Azione sconosciuta: \${azione.tipo}\`)
}

export default function Conto() {
  const [quanti, invia] = useReducer(riduci, 0)
  return (
    <>
      <button onClick={() => invia({ tipo: 'aggiungi', n: 5 })}>{quanti}</button>
      <button onClick={() => invia({ tipo: 'azzera' })}>Azzera</button>
    </>
  )
}`, { vedi: 'c27' }],
    ['useId', 'Crea un codice unico, utile per collegare etichetta e casella.', `import { useId } from 'react'

export default function Campo() {
  const id = useId()
  return (
    <>
      <label htmlFor={id}>Nome</label> <input id={id} />
    </>
  )
}`, { vedi: 'c12' }],
  ]],
  ['Hook per casi particolari', [
    ['useMemo', 'Conserva il risultato di un calcolo pesante finché i dati non cambiano.', `const ordinati = useMemo(
  () => contatti.toSorted(confronta),
  [contatti],
)`, { vedi: 'c38' }],
    ['useCallback', 'Conserva una funzione. Serve solo insieme a `memo` o a un effetto.', `const elimina = useCallback((id) => {
  setContatti((prima) => prima.filter((c) => c.id !== id))
}, [])`, { vedi: 'c38' }],
    ['useDeferredValue', 'Tiene il valore vecchio mentre prepara quello nuovo: la casella resta veloce.', `import { useDeferredValue, useState } from 'react'

const righe = Array.from({ length: 2000 }, (_, i) => \`Riga \${i + 1}\`)

export default function Cerca() {
  const [testo, setTesto] = useState('')
  const calmo = useDeferredValue(testo)
  const trovate = righe.filter((r) => r.includes(calmo))

  return (
    <>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} placeholder="Un numero" />
      <p>{trovate.length} righe{testo !== calmo && ', aggiorno…'}</p>
    </>
  )
}`, { vedi: 'c38' }],
    ['useTransition', 'Segna un aggiornamento come non urgente e dice se è in corso.', `import { useState, useTransition } from 'react'

export default function Schede() {
  const [scheda, setScheda] = useState('Dati')
  const [inCorso, avvia] = useTransition()

  return (
    <>
      {['Dati', 'Foto'].map((nome) => (
        <button key={nome} onClick={() => avvia(() => setScheda(nome))}>{nome}</button>
      ))}
      <p style={{ opacity: inCorso ? 0.5 : 1 }}>Scheda aperta: {scheda}</p>
    </>
  )
}`, { vedi: 'c38' }],
    ['useActionState', 'Collega un modulo a una funzione `async` e tiene traccia di risultato e attesa.', `import { useActionState } from 'react'

async function salva(prima, modulo) {
  await new Promise((r) => setTimeout(r, 600))
  return modulo.get('nome') ? \`Salvato: \${modulo.get('nome')}\` : 'Scrivi il nome.'
}

export default function Modulo() {
  const [esito, azione, inCorso] = useActionState(salva, '')
  return (
    <form action={azione}>
      <input name="nome" aria-label="Nome" />
      <button disabled={inCorso}>{inCorso ? 'Salvo…' : 'Salva'}</button>
      <p role="status">{esito}</p>
    </form>
  )
}`, { vedi: 'c35' }],
    ['useFormStatus', 'Dice se il modulo che contiene il componente sta inviando.', `import { useFormStatus } from 'react-dom'

function Invia() {
  const { pending } = useFormStatus()
  return <button disabled={pending}>{pending ? 'Invio…' : 'Invia'}</button>
}`, { vedi: 'c35' }],
    ['useOptimistic', 'Mostra subito il risultato atteso e torna indietro se fallisce.', `import { useOptimistic, useState } from 'react'

const salva = (valore) => new Promise((r) => setTimeout(() => r(valore), 900))

export default function Preferito() {
  const [preferito, setPreferito] = useState(false)
  const [mostrato, anticipa] = useOptimistic(preferito)

  async function cambia() {
    anticipa(!preferito)
    setPreferito(await salva(!preferito))
  }

  return (
    <form action={cambia}>
      <button>{mostrato ? '★ Preferito' : '☆ Aggiungi'}</button>
    </form>
  )
}`, { vedi: 'c35' }],
    ['use', 'Legge una promessa o un contesto. Può stare dentro un `if`.', `const contatti = use(promessaContatti) // serve un Suspense più in alto
const tema = use(TemaContext)`, { vedi: 'c37' }],
    ['useLayoutEffect', 'Come `useEffect`, ma prima che l’utente veda la pagina. Serve per misurare.', `useLayoutEffect(() => {
  setAltezza(elemento.current.offsetHeight)
}, [])`, { vedi: 'c32' }],
    ['useEffectEvent', 'Una funzione che un effetto può chiamare leggendo sempre i valori più recenti.', `const avvisa = useEffectEvent(() => mostraAvviso(tema))

useEffect(() => {
  const collegamento = collegati(stanza, avvisa)
  return () => collegamento.chiudi()
}, [stanza])`, { vedi: 'c29' }],
    ['useSyncExternalStore', 'Legge un dato che vive fuori da React e può cambiare.', `const inLinea = useSyncExternalStore(
  (avvisa) => {
    addEventListener('online', avvisa)
    addEventListener('offline', avvisa)
    return () => {
      removeEventListener('online', avvisa)
      removeEventListener('offline', avvisa)
    }
  },
  () => navigator.onLine,
)`],
  ]],
  ['Componenti di React', [
    ['StrictMode', 'Durante lo sviluppo disegna due volte, per farti scoprire gli errori.', `<StrictMode>
  <App />
</StrictMode>`, { vedi: 'c22' }],
    ['Suspense', 'Mostra un’attesa finché il contenuto non è pronto.', `<Suspense fallback={<p>Carico…</p>}>
  <Contatti />
</Suspense>`, { vedi: 'c37' }],
    ['lazy', 'Scarica un componente solo quando serve.', `const Impostazioni = lazy(() => import('./pagine/Impostazioni'))`, { vedi: 'c37' }],
    ['memo', 'Salta il disegno se le props non sono cambiate.', `const Riga = memo(function Riga({ contatto }) {
  return <li>{contatto.nome}</li>
})`, { vedi: 'c38' }],
    ['createPortal', 'Disegna in un altro punto della pagina.', `import { createPortal } from 'react-dom'

function Avviso({ children }) {
  return createPortal(<p role="status">{children}</p>, document.body)
}`, { vedi: 'c32' }],
    ['Activity', 'Nasconde una parte senza perdere il suo stato.', `import { Activity, useState } from 'react'

export default function App() {
  const [visibile, setVisibile] = useState(true)
  return (
    <>
      <button onClick={() => setVisibile(!visibile)}>Mostra o nascondi</button>
      <Activity mode={visibile ? 'visible' : 'hidden'}>
        <input placeholder="Scrivi, poi nascondi e mostra" />
      </Activity>
    </>
  )
}`],
    ['Error boundary', 'Se una parte si rompe, il resto continua a funzionare. È l’unico caso in cui serve una classe.', `import { Component } from 'react'

export class Protezione extends Component {
  state = { errore: null }
  static getDerivedStateFromError(errore) { return { errore } }
  render() {
    return this.state.errore ? <p role="alert">Qualcosa non va.</p> : this.props.children
  }
}`, { vedi: 'c36' }],
    ['createRoot', 'Collega React a un elemento della pagina HTML. Si usa una volta, in `main.jsx`.', `createRoot(document.getElementById('root')).render(<App />)`],
  ]],
  ['Moduli', [
    ['Casella di testo', 'Il valore sta nello stato.', `<input value={nome} onChange={(e) => setNome(e.target.value)} />`],
    ['Casella da spuntare', 'Si legge `checked`, non `value`.', `<input type="checkbox" checked={acceso} onChange={(e) => setAcceso(e.target.checked)} />`, { cerca: 'checkbox' }],
    ['Scelta tra opzioni', '`value` sta su `select`, non su `option`.', `<select value={gruppo} onChange={(e) => setGruppo(e.target.value)}>
  <option>Amici</option>
  <option>Lavoro</option>
</select>`, { cerca: 'select menu a tendina' }],
    ['Una scelta sola', 'Tutti i pulsanti hanno lo stesso `name`.', `{['chiaro', 'scuro'].map((t) => (
  <label key={t}>
    <input type="radio" name="tema" checked={tema === t} onChange={() => setTema(t)} />
    {t}
  </label>
))}`, { cerca: 'radio' }],
    ['Testo lungo', 'Come una casella di testo.', `<textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} />`, { cerca: 'textarea' }],
    ['Numero', 'Il valore resta un testo: convertilo quando lo usi.', `<input type="number" value={eta} onChange={(e) => setEta(e.target.value)} />

const anni = Number(eta)`],
    ['Una funzione per tutte le caselle', 'Ogni casella ha il suo `name`.', `import { useState } from 'react'

export default function Dati() {
  const [dati, setDati] = useState({ nome: '', email: '' })
  const cambia = (e) => setDati({ ...dati, [e.target.name]: e.target.value })

  return (
    <>
      <input name="nome" value={dati.nome} onChange={cambia} placeholder="Nome" />
      <input name="email" value={dati.email} onChange={cambia} placeholder="Email" />
      <p>{JSON.stringify(dati)}</p>
    </>
  )
}`],
    ['Modulo senza stato', 'Legge tutto all’invio.', `export default function Modulo() {
  function invia(evento) {
    evento.preventDefault()
    const dati = Object.fromEntries(new FormData(evento.currentTarget))
    console.log(dati)
  }

  return (
    <form onSubmit={invia}>
      <input name="nome" defaultValue="Anna" aria-label="Nome" />
      <button>Invia</button>
    </form>
  )
}`, { cerca: 'formdata non controllato' }],
  ]],
  ['Eventi', [
    ['onClick', 'Clic, o Invio e Spazio su un bottone.', `<button onClick={() => elimina(id)}>Elimina</button>`],
    ['onChange', 'Il valore di una casella cambia.', `<input value={testo} onChange={(e) => setTesto(e.target.value)} />`],
    ['onSubmit', 'Invio di un modulo.', `function invia(evento) {
  evento.preventDefault()
  salva()
}

<form onSubmit={invia}>…</form>`],
    ['onKeyDown', 'Un tasto viene premuto.', `<input onKeyDown={(e) => e.key === 'Escape' && chiudi()} />`],
    ['onFocus, onBlur', 'La casella riceve o perde il cursore.', `<input onBlur={controlla} />`],
    ['onPointerEnter', 'Il puntatore entra nell’elemento. `onPointerLeave` quando esce.', `<li onPointerEnter={() => setSopra(id)} onPointerLeave={() => setSopra(null)}>…</li>`, { cerca: 'mouse hover' }],
    ['onClose', 'Una finestra `dialog` si chiude.', `<dialog onClose={alChiudere}>…</dialog>`],
    ['stopPropagation()', 'L’evento non arriva agli elementi che lo contengono.', `<li onClick={apri}>
  <button onClick={(e) => { e.stopPropagation(); elimina() }}>Elimina</button>
</li>`],
  ]],
  ['Stile', [
    ['className', 'Assegna una classe CSS.', `<p className="nota">Testo</p>`],
    ['CSS Module', 'Classi che valgono solo per un componente.', `import stili from './Menu.module.css'

<nav className={stili.menu}>…</nav>`, { vedi: 'c04' }],
    ['due classi', 'Unisce due classi in un testo.', '<a className={`${stili.voce} ${stili.attiva}`}>Contatti</a>'],
    ['classe a scelta', 'Aggiunge una classe solo in un caso.', `<li className={scelta ? stili.accesa : undefined}>Voce</li>`],
    ['tante classi', 'Tiene solo quelle vere.', `export default function Voce({ attiva = true, grande = false }) {
  const classi = ['voce', attiva && 'attiva', grande && 'grande']
  return <a href="#a" className={classi.filter(Boolean).join(' ')}>Contatti</a>
}`],
    ['style', 'Stile in linea: un oggetto. I numeri diventano pixel.', `<div style={{ backgroundColor: colore, marginTop: 12 }} />`],
    ['variabile CSS', 'Passa al CSS un valore calcolato.', `export default function Barra({ percento = 40 }) {
  return (
    <div style={{ '--avanzamento': \`\${percento}%\`, background: '#ccc' }}>
      <div style={{ width: 'var(--avanzamento)', height: 14, background: 'teal' }} />
    </div>
  )
}`],
  ]],
  ['React Router', [
    ['BrowserRouter', 'Collega l’app all’indirizzo del browser.', `<BrowserRouter>
  <App />
</BrowserRouter>`, { vedi: 'c08' }],
    ['Routes e Route', 'Abbinano un indirizzo a una pagina.', `import { Link, Route, Routes } from 'react-router'

export default function App() {
  return (
    <>
      <nav><Link to="/">Contatti</Link> <Link to="/info">Info</Link></nav>
      <Routes>
        <Route path="/" element={<p>Ecco i contatti</p>} />
        <Route path="/info" element={<p>Ecco le informazioni</p>} />
        <Route path="*" element={<p>Pagina non trovata</p>} />
      </Routes>
    </>
  )
}`],
    ['Outlet', 'Il posto in cui compare la pagina dentro la cornice.', `<main>
  <Outlet />
</main>`],
    ['Link', 'Collegamento che non ricarica l’app.', `<Link to="/nuovo">Nuovo</Link>`],
    ['NavLink', 'Collegamento che sa se porta alla pagina aperta.', `<NavLink
  to="/"
  className={({ isActive }) => (isActive ? 'attiva' : undefined)}
>
  Contatti
</NavLink>`],
    ['useParams', 'Legge i valori scritti nell’indirizzo. Sono sempre testo.', `// <Route path="/contatti/:id" element={<Dettaglio />} />
const { id } = useParams()`, { vedi: 'c11' }],
    ['useNavigate', 'Cambia pagina dal codice.', `const vaiA = useNavigate()

vaiA('/')
vaiA(-1)`],
    ['useSearchParams', 'Legge e scrive la parte dopo il punto interrogativo.', `const [parametri, setParametri] = useSearchParams()

parametri.get('gruppo')
setParametri({ gruppo: 'Amici' })`],
    ['useLocation', 'L’indirizzo attuale.', `const { pathname } = useLocation()`],
  ]],
]
