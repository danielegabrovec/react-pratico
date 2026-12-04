# Ref, misure e portali

Di solito dici a React **che cosa** mostrare. A volte però devi dare un ordine a un elemento: prendi il cursore, scorri fin qui, quanto sei alto? Per questo serve un riferimento.

## Comandare un elemento

```jsx viva
import { useRef } from 'react'

export default function Messaggi() {
  const fondo = useRef(null)
  const casella = useRef(null)

  return (
    <>
      <button onClick={() => casella.current.focus()}>Scrivi</button>
      <button onClick={() => fondo.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' })}>Vai in fondo</button>
      <div style={{ height: 90, overflow: 'auto', border: '1px solid #8fa5b3' }}>
        {Array.from({ length: 20 }, (_, i) => <p key={i}>Messaggio {i + 1}</p>)}
        <p ref={fondo}>Ultimo messaggio</p>
      </div>
      <input ref={casella} aria-label="Messaggio" />
    </>
  )
}
```

`current` è vuoto durante il primo disegno, perché l’elemento non esiste ancora. Usalo negli eventi e negli effetti.

## Ricordare senza ridisegnare

Un ref conserva anche un valore qualsiasi. A differenza dello stato, cambiarlo **non** ridisegna il componente. Va bene per ciò che non si vede, come il numero di un timer:

```jsx viva
import { useRef, useState } from 'react'

export default function Cronometro() {
  const [decimi, setDecimi] = useState(0)
  const timer = useRef(null)

  function parti() {
    clearInterval(timer.current)
    timer.current = setInterval(() => setDecimi((d) => d + 1), 100)
  }

  return (
    <>
      <p>{(decimi / 10).toFixed(1)}</p>
      <button onClick={parti}>Parti</button>
      <button onClick={() => clearInterval(timer.current)}>Ferma</button>
    </>
  )
}
```

## Misurare prima che si veda

`useEffect` parte quando la pagina è già sullo schermo. Se devi misurare un elemento e poi spostarlo, si vedrebbe un salto. `useLayoutEffect` parte un attimo prima:

```jsx viva
import { useLayoutEffect, useRef, useState } from 'react'

export default function Misura() {
  const [testo, setTesto] = useState('Allargami')
  const [larga, setLarga] = useState(0)
  const scritta = useRef(null)

  useLayoutEffect(() => {
    setLarga(Math.round(scritta.current.getBoundingClientRect().width))
  }, [testo])

  return (
    <>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} aria-label="Testo" />
      <p><strong ref={scritta}>{testo}</strong> è larga {larga} pixel</p>
    </>
  )
}
```

Usalo solo per le misure: finché lavora, la pagina aspetta.

## Uscire dal contenitore

Un avviso dentro un riquadro con `overflow: hidden` viene tagliato. `createPortal` lo disegna in un altro punto della pagina. Per React resta figlio del componente che lo ha creato: riceve gli stessi contesti e i suoi eventi salgono fino a lì.

```jsx viva
import { useState } from 'react'
import { createPortal } from 'react-dom'

export default function App() {
  const [aperto, setAperto] = useState(false)

  return (
    <div style={{ height: 60, overflow: 'hidden', border: '1px dashed #8fa5b3' }}>
      <button onClick={() => setAperto(!aperto)}>Avviso</button>
      {aperto && createPortal(<p role="status">Sono fuori dal riquadro.</p>, document.body)}
    </div>
  )
}
```

Per finestre e menu spesso non serve: `<dialog>` e `popover` stanno già sopra a tutto.

## Nella rubrica

`Finestra` usa un ref per chiamare `showModal()`. L’elenco dei contatti invece trova la lettera con `getElementById`: per un punto da raggiungere, un `id` nella pagina è la soluzione più semplice.

:::esercizio Prova tu
Fai in modo che il cursore sia già nella casella di ricerca quando apri la pagina Contatti.
???
`CampoCerca` passa la richiesta alla sua casella:

```jsx
<input autoFocus … />
```

`autoFocus` basta, senza ref. Usalo con prudenza: sul telefono apre subito la tastiera, e chi usa un lettore di schermo salta il titolo.
:::
