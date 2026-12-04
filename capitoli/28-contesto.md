# Contesto a fondo

Nel [capitolo 10](#c10) il contesto ha portato i contatti a tutte le pagine. Qui vediamo come si comporta e quando conviene evitarlo.

## Vale il più vicino

Un componente legge il valore dal primo contesto che trova salendo. Se non ce n’è nessuno, usa il valore scritto in `createContext`:

```jsx viva
import { createContext, useContext } from 'react'

const Colore = createContext('gray')

function Macchia() {
  const colore = useContext(Colore)
  return <span style={{ display: 'inline-block', padding: 12, margin: 4, color: 'white', background: colore }}>{colore}</span>
}

export default function App() {
  return (
    <>
      <Macchia />
      <Colore value="teal">
        <Macchia />
        <Colore value="crimson"><Macchia /></Colore>
      </Colore>
    </>
  )
}
```

## Contesto e reducer insieme

È una coppia utile quando molti componenti leggono e cambiano gli stessi dati. I due contesti sono separati: chi manda solo azioni non si ridisegna quando cambiano i dati.

```jsx viva
import { createContext, useContext, useReducer } from 'react'

const Voci = createContext([])
const Invia = createContext(null)

function riduci(voci, azione) {
  if (azione.tipo === 'aggiungi') return [...voci, azione.nome]
  if (azione.tipo === 'svuota') return []
  throw new Error(`Azione sconosciuta: ${azione.tipo}`)
}

function Pulsanti() {
  const invia = useContext(Invia)
  console.log('disegno Pulsanti')
  return (
    <>
      <button onClick={() => invia({ tipo: 'aggiungi', nome: 'Pane' })}>Pane</button>
      <button onClick={() => invia({ tipo: 'svuota' })}>Svuota</button>
    </>
  )
}

function Conto() {
  return <p>Nel cestino: {useContext(Voci).length}</p>
}

function Cestino({ children }) {
  const [voci, invia] = useReducer(riduci, [])
  return <Invia value={invia}><Voci value={voci}>{children}</Voci></Invia>
}

export default function App() {
  return <Cestino><Pulsanti /><Conto /></Cestino>
}
```

Il messaggio compare una volta sola. `Pulsanti` e `Conto` arrivano a `Cestino` come `children`, quindi sono gli stessi elementi di prima anche quando `Cestino` si ridisegna.

## Quando non serve

Il contesto nasconde da dove arrivano i dati. Prima prova altre due strade:

1. **Passare le props.** Due o tre livelli non sono un problema.
2. **Passare elementi già pronti.** Se `Pagina` riceve `azioni={<Bottone … />}`, non deve sapere che cosa fa quel pulsante.

Usalo per ciò che riguarda molte parti lontane: utente, tema, lingua, dati principali.

## Nella rubrica

`createContext(null)` ha un difetto: se dimentichi `ContattiProvider`, l’errore parla di `null` e non dice dove guardare. Un controllo in `useContatti` lo rende chiaro:

```jsx
export function useContatti() {
  const dati = useContext(ContattiContext)
  if (!dati) throw new Error('useContatti va usato dentro ContattiProvider')
  return dati
}
```

:::esercizio Prova tu
Nell’esempio del cestino, mostra anche i nomi delle voci senza passare props.
???
```jsx
function Elenco() {
  return <p>{useContext(Voci).join(', ')}</p>
}
```

Poi scrivi `<Elenco />` accanto a `<Conto />`.
:::
