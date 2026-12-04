# Come disegna React

La rubrica funziona. In questa parte guardiamo **perché** funziona, così saprai costruire app diverse da questa. Ogni pagina ha esempi vivi: premi **Modifica** e cambiali.

## Un componente è una funzione che React chiama

Quando cambia uno stato, React chiama di nuovo il componente per sapere che cosa mostrare. Questo si chiama **disegno**, in inglese *render*. Premi il pulsante e leggi i messaggi:

```jsx viva
import { useState } from 'react'

function Orologio() {
  console.log('disegno Orologio')
  return <p>Sono le {new Date().toLocaleTimeString('it')}</p>
}

export default function App() {
  const [n, setN] = useState(0)
  console.log('disegno App')

  return (
    <>
      <button onClick={() => setN(n + 1)}>Premuto {n} volte</button>
      <Orologio />
    </>
  )
}
```

`Orologio` non usa `n`, eppure viene disegnato. La regola è questa: **quando un componente si ridisegna, si ridisegnano anche quelli che contiene**.

## Disegnare non vuol dire rifare la pagina

Il risultato del disegno è una descrizione. React la confronta con quella precedente e cambia nella pagina solo le parti diverse. Scrivi nella casella mentre i secondi avanzano:

```jsx viva
import { useEffect, useState } from 'react'

export default function App() {
  const [secondi, setSecondi] = useState(0)

  useEffect(() => {
    const orologio = setInterval(() => setSecondi((s) => s + 1), 1000)
    return () => clearInterval(orologio)
  }, [])

  return (
    <>
      <p>Secondi: {secondi}</p>
      <input placeholder="Scrivi qui" aria-label="Prova" />
    </>
  )
}
```

`App` si ridisegna ogni secondo, ma il testo resta: la casella è uguale a prima e React non la tocca. I passaggi sono sempre tre:

1. **Qualcosa cambia**: uno stato, oppure i dati di un contesto.
2. **React disegna**: chiama i componenti e legge che cosa restituiscono.
3. **React aggiorna la pagina**: modifica solo le differenze. Poi partono gli [effetti](#c29).

## Durante il disegno non si cambia niente fuori

React può chiamare un componente quante volte vuole. Con gli stessi dati deve restituire sempre la stessa cosa, e non deve modificare niente che esista già. Qui la regola è violata:

```jsx viva stretta
let ultimo = 0

function Posto() {
  ultimo = ultimo + 1
  return <li>Posto {ultimo}</li>
}

export default function App() {
  return (
    <ul>
      <Posto />
      <Posto />
      <Posto />
    </ul>
  )
}
```

I posti sono 2, 4 e 6. Questo esempio è dentro `StrictMode`, che durante lo sviluppo chiama ogni componente **due volte** proprio per far emergere errori così. Nell’app pubblicata la chiamata è una sola.

Le modifiche vanno nelle funzioni che rispondono ai clic, oppure negli effetti.

## Nella rubrica

`StrictMode` avvolge tutta l’app:

```file src/main.jsx righe=8-16
```

Per questo, durante lo sviluppo, nella scheda **Rete** del browser vedi partire due richieste dei contatti.

:::esercizio Prova tu
Correggi l’esempio dei posti: i numeri devono essere 1, 2 e 3 anche con `StrictMode`.
???
Il numero arriva da fuori, come prop. Così il componente non cambia niente.

```jsx viva stretta
function Posto({ numero }) {
  return <li>Posto {numero}</li>
}

export default function App() {
  return (
    <ul>
      {[1, 2, 3].map((n) => <Posto key={n} numero={n} />)}
    </ul>
  )
}
```
:::
