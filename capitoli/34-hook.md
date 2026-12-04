# Hook personali

Quando due componenti ripetono lo stesso giro di stato ed effetti, sposta quel giro in una funzione. Se il nome comincia con `use`, è un hook tuo.

## Da codice ripetuto a hook

```jsx viva
import { useEffect, useState } from 'react'

function useOra() {
  const [ora, setOra] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setOra(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return ora
}

function Orologio() {
  return <p>{useOra().toLocaleTimeString('it')}</p>
}

function Saluto() {
  return <p>{useOra().getHours() < 13 ? 'Buongiorno' : 'Buonasera'}</p>
}

export default function App() {
  return <><Orologio /><Saluto /></>
}
```

Chi usa `useOra` non vede timer né pulizia: riceve un’ora aggiornata.

## Condivide il lavoro, non i dati

Ogni componente che chiama l’hook ha il **suo** stato:

```jsx viva
import { useState } from 'react'

function useConto() {
  const [n, setN] = useState(0)
  return [n, () => setN((prima) => prima + 1)]
}

function Pulsante({ nome }) {
  const [n, aggiungi] = useConto()
  return <button onClick={aggiungi}>{nome}: {n}</button>
}

export default function App() {
  return <><Pulsante nome="Mele" /><Pulsante nome="Pere" /></>
}
```

Per avere gli stessi dati ovunque servono un [contesto](#c28) o uno stato più in alto.

## Aspettare che l’utente si fermi

Questo hook torna utile in ogni ricerca:

```jsx viva
import { useEffect, useState } from 'react'

function useCalmo(valore, attesa = 400) {
  const [calmo, setCalmo] = useState(valore)

  useEffect(() => {
    const timer = setTimeout(() => setCalmo(valore), attesa)
    return () => clearTimeout(timer)
  }, [valore, attesa])

  return calmo
}

export default function Ricerca() {
  const [testo, setTesto] = useState('')
  const calmo = useCalmo(testo)

  return (
    <>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} placeholder="Scrivi in fretta" />
      <p>Cerco: {calmo}</p>
    </>
  )
}
```

## Le due regole degli hook

1. Si chiamano **in cima** al componente: mai dentro `if`, cicli o funzioni interne, e mai dopo un `return`.
2. Si chiamano solo da componenti e da altri hook.

React non conosce i nomi dei tuoi stati. Li distingue dall’ordine in cui li chiedi, e l’ordine deve restare sempre lo stesso. `npm run lint` controlla entrambe le regole. Fa eccezione [`use`](#c37), che può stare in un `if`.

## Nella rubrica

`useStatoSalvato` è uno `useState` che ricorda il valore dopo la chiusura del browser:

```file src/dati/useStatoSalvato.js
```

:::esercizio Prova tu
Scrivi `useTitolo`, che cambia il titolo della scheda del browser. Chi lo usa scrive `useTitolo('Contatti')`.
???
```jsx
function useTitolo(titolo) {
  useEffect(() => {
    document.title = `${titolo} — Rubrica`
  }, [titolo])
}
```

Da React 19 puoi anche scrivere `<title>Contatti — Rubrica</title>` in un componente: React lo sposta al suo posto.
:::
