# Se una parte si rompe

Se un componente va in errore mentre si disegna, React toglie **tutta** l’app dallo schermo. Un *error boundary* limita il danno a una parte sola.

## La pagina bianca

```jsx viva
import { useState } from 'react'

function Scheda({ contatto }) {
  return <p>{contatto.nome}</p>
}

export default function App() {
  const [contatto, setContatto] = useState({ nome: 'Anna' })
  return (
    <>
      <h3>Rubrica</h3>
      <Scheda contatto={contatto} />
      <button onClick={() => setContatto(undefined)}>Perdi il contatto</button>
    </>
  )
}
```

Spariscono anche il titolo e il pulsante, che non c’entrano niente.

## Una protezione

Questo è l’unico caso in cui in React serve ancora una classe. Si scrive una volta e si riusa ovunque:

```jsx viva
import { Component, useState } from 'react'

class Protezione extends Component {
  state = { errore: null }

  static getDerivedStateFromError(errore) {
    return { errore }
  }

  render() {
    if (!this.state.errore) return this.props.children
    return (
      <p role="alert">
        Questa parte non funziona.{' '}
        <button onClick={() => this.setState({ errore: null })}>Riprova</button>
      </p>
    )
  }
}

function Scheda({ contatto }) {
  return <p>{contatto.nome}</p>
}

export default function App() {
  const [contatto, setContatto] = useState({ nome: 'Anna' })
  return (
    <>
      <h3>Rubrica</h3>
      <Protezione><Scheda contatto={contatto} /></Protezione>
      <button onClick={() => setContatto(undefined)}>Perdi il contatto</button>
      <button onClick={() => setContatto({ nome: 'Marco' })}>Ritrovalo</button>
    </>
  )
}
```

Perdi il contatto, ritrovalo e premi **Riprova**. Il titolo non si muove mai.

## Che cosa non copre

La protezione vale per gli errori **durante il disegno**. Non vede quelli negli eventi e nelle funzioni `async`: lì usa `try` e `catch`, come spiega [prova, e se fallisce](#js-errori).

Un dato che può mancare non è un errore: gestiscilo con un `if`. La protezione serve per ciò che non avevi previsto.

## Dove metterla

- Una attorno alle pagine, così il menu resta usabile.
- Una attorno alle parti che dipendono da altri: grafici, mappe, librerie esterne.

## Nella rubrica

Il posto giusto è `Cornice`, attorno a `Outlet`. La `key` azzera l’errore quando cambi pagina:

```jsx
const { pathname } = useLocation()

<Protezione key={pathname}>
  <Outlet />
</Protezione>
```

:::esercizio Prova tu
Fai in modo che `Protezione` mostri un testo scelto da chi la usa.
???
Aggiungi una prop con un valore predefinito:

```jsx
<p role="alert">{this.props.messaggio ?? 'Questa parte non funziona.'}</p>
```

E poi: `<Protezione messaggio="La mappa non si apre.">`.
:::
