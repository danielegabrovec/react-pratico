export const intro = 'Componenti React scritti in TypeScript, controllati dal compilatore. I file si chiamano `.tsx`. Il resto di React è uguale: cerca nella tabella JSX.'

export const tabelle = [
  ['Props', [
    ['props con un tipo', 'Se ne dimentichi una o sbagli il tipo, l’editor lo segna.', `type Props = {
  nome: string
  eta?: number
}

export default function Saluto({ nome = 'Anna', eta }: Props) {
  return <p>Ciao {nome}{eta && \`, hai \${eta} anni\`}</p>
}`, { vedi: 'c40', alto: 60 }],
    ['children', 'Qualsiasi cosa React sappia mostrare.', `import type { ReactNode } from 'react'

function Riquadro({ titolo, children }: { titolo: string; children: ReactNode }) {
  return <section><h3>{titolo}</h3>{children}</section>
}

export default function App() {
  return <Riquadro titolo="Note"><p>Testo</p></Riquadro>
}`, { cerca: 'reactnode' }],
    ['scelta tra valori', 'L’editor suggerisce le varianti.', `type Props = { variante?: 'pieno' | 'leggero' | 'pericolo' }

export function Etichetta({ variante = 'pieno' }: Props) {
  return <span className={variante}>Etichetta</span>
}`, { cerca: 'unione varianti' }],
    ['funzione come prop', 'Che cosa riceve e che cosa restituisce.', `type Props = {
  nome: string
  alScegliere: (nome: string) => void
}

export function Voce({ nome, alScegliere }: Props) {
  return <button onClick={() => alScegliere(nome)}>{nome}</button>
}`, { cerca: 'callback' }],
    ['tutte le props di un tag', 'Un bottone tuo che accetta anche `disabled`, `type` e le altre.', `import type { ComponentProps } from 'react'

type Props = ComponentProps<'button'> & { icona?: string }

export default function Bottone({ icona, children = 'Salva', ...resto }: Props) {
  return <button {...resto}>{icona} {children}</button>
}`, { cerca: 'componentprops attributi html resto' }],
    ['tutte le props di un componente', 'Parte da un componente che hai già.', `import type { ComponentProps } from 'react'

function Avatar({ nome, misura }: { nome: string; misura: number }) {
  return <span style={{ width: misura }}>{nome[0]}</span>
}

export function AvatarGrande(props: Omit<ComponentProps<typeof Avatar>, 'misura'>) {
  return <Avatar misura={96} {...props} />
}`],
    ['props che vanno insieme', 'O collegamento o bottone, mai a metà.', `type Props =
  | { verso: string; alClic?: never }
  | { alClic: () => void; verso?: never }

export function Azione({ verso, alClic }: Props) {
  return verso ? <a href={verso}>Apri</a> : <button onClick={alClic}>Apri</button>
}`, { cerca: 'unione discriminata esclusive' }],
    ['componente come prop', 'Passa un componente da usare come icona.', `import type { ComponentType } from 'react'

const Stella = () => <svg width="12" height="12"><circle cx="6" cy="6" r="6" /></svg>

function Voce({ icona: Icona }: { icona: ComponentType }) {
  return <p><Icona /> Preferiti</p>
}

export default function App() {
  return <Voce icona={Stella} />
}`],
    ['style e className', 'I tipi per lasciare libertà sullo stile.', `import type { CSSProperties } from 'react'

type Props = { className?: string; style?: CSSProperties }

export const Linea = (props: Props) => <hr {...props} />`],
  ]],
  ['Stato', [
    ['useState', 'Di solito il tipo si ricava dal valore iniziale.', `import { useState } from 'react'

export default function Contatore() {
  const [n, setN] = useState(0) // number
  return <button onClick={() => setN(n + 1)}>{n}</button>
}`, { vedi: 'c40' }],
    ['dato che arriva dopo', 'All’inizio è `null`: TypeScript ti obbliga a pensarci.', `import { useState } from 'react'

type Contatto = { id: number; nome: string }

export default function Scheda() {
  const [contatto, setContatto] = useState<Contatto | null>(null)

  if (!contatto) return <button onClick={() => setContatto({ id: 1, nome: 'Anna' })}>Carica</button>
  return <p>{contatto.nome}</p>
}`, { cerca: 'null' }],
    ['elenco vuoto', 'Senza il tipo, non accetterebbe niente.', `import { useState } from 'react'

export default function Nomi() {
  const [nomi, setNomi] = useState<string[]>([])
  return <button onClick={() => setNomi([...nomi, 'Anna'])}>{nomi.length} nomi</button>
}`, { cerca: 'array never' }],
    ['scelta tra valori nello stato', 'Solo i valori previsti.', `import { useState } from 'react'

type Tema = 'chiaro' | 'scuro'

export default function Preferenze() {
  const [tema, setTema] = useState<Tema>('chiaro')
  return <button onClick={() => setTema(tema === 'chiaro' ? 'scuro' : 'chiaro')}>{tema}</button>
}`],
    ['useReducer', 'Ogni azione ha le sue voci.', `import { useReducer } from 'react'

type Azione = { tipo: 'aggiungi'; n: number } | { tipo: 'azzera' }

function riduci(quanti: number, azione: Azione): number {
  switch (azione.tipo) {
    case 'aggiungi': return quanti + azione.n
    case 'azzera': return 0
  }
}

export default function Conto() {
  const [quanti, invia] = useReducer(riduci, 0)
  return <button onClick={() => invia({ tipo: 'aggiungi', n: 5 })}>{quanti}</button>
}`, { vedi: 'c27' }],
  ]],
  ['Eventi e moduli', [
    ['evento scritto nel JSX', 'Il tipo arriva da solo.', `import { useState } from 'react'

export default function Casella() {
  const [testo, setTesto] = useState('')
  return <input value={testo} onChange={(e) => setTesto(e.target.value)} />
}`],
    ['cambio di una casella', 'Quando la funzione sta fuori dal JSX.', `import type { ChangeEvent } from 'react'

function cambia(evento: ChangeEvent<HTMLInputElement>) {
  console.log(evento.target.value)
}

export const Casella = () => <input onChange={cambia} />`, { cerca: 'changeevent onchange' }],
    ['una funzione per più caselle', 'Unisce i tipi dei tre elementi.', `import type { ChangeEvent } from 'react'

type Casella = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

export function cambia({ target }: ChangeEvent<Casella>) {
  console.log(target.name, target.value)
}`],
    ['invio di un modulo', 'Legge tutte le caselle.', `import type { ComponentProps } from 'react'

const invia: ComponentProps<'form'>['onSubmit'] = (evento) => {
  evento.preventDefault()
  const dati = new FormData(evento.currentTarget)
  console.log(dati.get('nome'))
}

export default function Modulo() {
  return <form onSubmit={invia}><input name="nome" defaultValue="Anna" /><button>Invia</button></form>
}`, { cerca: 'submit onsubmit form' }],
    ['clic', 'Con l’elemento che ha ricevuto l’evento.', `import type { MouseEvent } from 'react'

function premi(evento: MouseEvent<HTMLButtonElement>) {
  console.log(evento.currentTarget.textContent)
}

export default function App() {
  return <button onClick={premi}>Premi</button>
}`, { cerca: 'mouseevent onclick' }],
    ['tastiera', 'Quale tasto è stato premuto.', `import type { KeyboardEvent } from 'react'

const tasto = (e: KeyboardEvent<HTMLInputElement>) => console.log(e.key)

export default function App() {
  return <input onKeyDown={tasto} placeholder="Scrivi" />
}`, { cerca: 'keyboardevent' }],
    ['azione di un modulo', 'Con `useActionState`.', `import { useActionState } from 'react'

type Esito = { errore?: string; salvato?: boolean }

async function salva(_prima: Esito, modulo: FormData): Promise<Esito> {
  return modulo.get('nome') ? { salvato: true } : { errore: 'Scrivi il nome.' }
}

export default function Modulo() {
  const [esito, azione, inCorso] = useActionState(salva, {})
  return (
    <form action={azione}>
      <input name="nome" aria-label="Nome" /><button disabled={inCorso}>Salva</button>
      <p role="status">{esito.errore ?? (esito.salvato && 'Salvato.')}</p>
    </form>
  )
}`, { vedi: 'c35' }],
  ]],
  ['Ref e contesto', [
    ['useRef su un elemento', 'Parte da `null`, perciò serve `?.`.', `import { useRef } from 'react'

export default function Cerca() {
  const casella = useRef<HTMLInputElement>(null)
  return (
    <>
      <input ref={casella} /><button onClick={() => casella.current?.focus()}>Scrivi</button>
    </>
  )
}`, { vedi: 'c32' }],
    ['useRef per un valore', 'Per esempio un timer.', `import { useRef } from 'react'

export function useRitardo() {
  const attesa = useRef<number | undefined>(undefined)
  return (funzione: () => void, ms: number) => {
    clearTimeout(attesa.current)
    attesa.current = window.setTimeout(funzione, ms)
  }
}`, { cerca: 'timer' }],
    ['ref come prop', 'Il genitore può raggiungere la casella.', `import type { ComponentProps } from 'react'

export function Casella({ ref, ...resto }: ComponentProps<'input'>) {
  return <input ref={ref} {...resto} />
}`, { cerca: 'forwardref' }],
    ['contesto con un controllo', 'Se manca il provider, l’errore lo dice chiaro.', `import { createContext, useContext } from 'react'

type Dati = { nomi: string[] }
const Contatti = createContext<Dati | null>(null)

function useContatti() {
  const dati = useContext(Contatti)
  if (!dati) throw new Error('useContatti va usato dentro <Contatti>')
  return dati
}

const Quanti = () => <p>Contatti: {useContatti().nomi.length}</p>

export default function App() {
  return <Contatti value={{ nomi: ['Anna', 'Marco'] }}><Quanti /></Contatti>
}`, { vedi: 'c28', cerca: 'usecontext createcontext' }],
  ]],
  ['Componenti e hook generici', [
    ['elenco per qualsiasi dato', 'Il tipo delle righe arriva da `righe`.', `import type { Key, ReactNode } from 'react'

type Props<T> = {
  righe: T[]
  chiave: (riga: T) => Key
  mostra: (riga: T) => ReactNode
}

function Elenco<T>({ righe, chiave, mostra }: Props<T>) {
  return <ul>{righe.map((r) => <li key={chiave(r)}>{mostra(r)}</li>)}</ul>
}

export default function App() {
  const persone = [{ id: 1, nome: 'Anna' }, { id: 2, nome: 'Marco' }]
  return <Elenco righe={persone} chiave={(p) => p.id} mostra={(p) => p.nome} />
}`, { cerca: 'generico lista', vedi: 'c40' }],
    ['scelta per qualsiasi valore', '`alCambio` riceve il tipo giusto.', `import { useState } from 'react'

type Props<T extends string> = { opzioni: readonly T[]; valore: T; alCambio: (v: T) => void }

function Scelta<T extends string>({ opzioni, valore, alCambio }: Props<T>) {
  return <>{opzioni.map((o) => <button key={o} aria-pressed={o === valore} onClick={() => alCambio(o)}>{o}</button>)}</>
}

export default function App() {
  const [tema, setTema] = useState<'chiaro' | 'scuro'>('chiaro')
  return <><Scelta opzioni={['chiaro', 'scuro']} valore={tema} alCambio={setTema} /><p>{tema}</p></>
}`, { cerca: 'generico select' }],
    ['hook che restituisce una coppia', '`as const` tiene l’ordine dei tipi.', `import { useState } from 'react'

export function useInterruttore(iniziale = false) {
  const [acceso, setAcceso] = useState(iniziale)
  const cambia = () => setAcceso((a) => !a)
  return [acceso, cambia] as const
}`, { vedi: 'c34' }],
    ['stato salvato nel browser', 'Vale per qualsiasi tipo di dato.', `import { useEffect, useState } from 'react'

export function useStatoSalvato<T>(chiave: string, iniziale: T) {
  const [valore, setValore] = useState<T>(() => {
    const salvato = localStorage.getItem(chiave)
    return salvato === null ? iniziale : (JSON.parse(salvato) as T)
  })

  useEffect(() => {
    localStorage.setItem(chiave, JSON.stringify(valore))
  }, [chiave, valore])

  return [valore, setValore] as const
}`, { cerca: 'localstorage' }],
    ['dati da un server', 'Uno stato per ogni caso.', `import { useEffect, useState } from 'react'

type Richiesta<T> = { stato: 'attesa' } | { stato: 'errore'; messaggio: string } | { stato: 'pronta'; dati: T }

export function useDati<T>(indirizzo: string) {
  const [richiesta, setRichiesta] = useState<Richiesta<T>>({ stato: 'attesa' })

  useEffect(() => {
    const controllo = new AbortController()
    fetch(indirizzo, { signal: controllo.signal })
      .then((r) => (r.ok ? (r.json() as Promise<T>) : Promise.reject(new Error(\`Errore \${r.status}\`))))
      .then((dati) => setRichiesta({ stato: 'pronta', dati }))
      .catch((e: Error) => {
        if (e.name !== 'AbortError') setRichiesta({ stato: 'errore', messaggio: e.message })
      })
    return () => controllo.abort()
  }, [indirizzo])

  return richiesta
}`, { cerca: 'fetch', vedi: 'c31' }],
    ['componente che diventa un altro tag', 'Un pulsante che sembra uguale ma è un collegamento.', `import type { ComponentProps, ElementType } from 'react'

type Props<E extends ElementType> = { come?: E } & Omit<ComponentProps<E>, 'come'>

export function Testo<E extends ElementType = 'p'>({ come, ...resto }: Props<E>) {
  const Tag: ElementType = come ?? 'p'
  return <Tag {...resto} />
}`, { cerca: 'polimorfico as' }],
  ]],
]
