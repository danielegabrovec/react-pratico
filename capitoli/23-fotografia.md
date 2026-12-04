# Lo stato è una fotografia

Chi comincia con React si chiede spesso perché un valore «non si aggiorna». La risposta è che ogni disegno ha la sua copia dello stato, e quella copia non cambia più.

## Tre volte uno fa uno

```jsx viva
import { useState } from 'react'

export default function Contatore() {
  const [n, setN] = useState(0)

  function aggiungiTre() {
    setN(n + 1)
    setN(n + 1)
    setN(n + 1)
    console.log('Qui n vale ancora', n)
  }

  return <button onClick={aggiungiTre}>{n}</button>
}
```

`n` è una costante. Se al momento del disegno valeva 0, le tre righe dicono tutte `setN(0 + 1)`. `setN` non cambia `n`: chiede a React **un nuovo disegno**, in cui `n` varrà 1.

## Partire dal valore più recente

Se il valore nuovo dipende da quello vecchio, passa una funzione. React le dà il valore aggiornato fino a quel punto:

```jsx viva
import { useState } from 'react'

export default function Contatore() {
  const [n, setN] = useState(0)

  function aggiungiTre() {
    setN((prima) => prima + 1)
    setN((prima) => prima + 1)
    setN((prima) => prima + 1)
  }

  return <button onClick={aggiungiTre}>{n}</button>
}
```

React raccoglie le tre richieste e ridisegna una volta sola, alla fine.

## La fotografia serve

Premi **Invia**, poi scegli subito Marco:

```jsx viva
import { useState } from 'react'

export default function Messaggio() {
  const [persona, setPersona] = useState('Anna')

  function invia() {
    setTimeout(() => console.log(`Messaggio inviato a ${persona}`), 2000)
  }

  return (
    <>
      <select value={persona} onChange={(e) => setPersona(e.target.value)} aria-label="Persona">
        <option>Anna</option>
        <option>Marco</option>
      </select>
      <button onClick={invia}>Invia</button>
    </>
  )
}
```

Il messaggio va ad Anna, cioè alla persona che vedevi quando hai premuto. La funzione ricorda i valori del **suo** disegno.

## Un valore iniziale che costa

Il valore tra le parentesi di `useState` serve solo la prima volta. Se calcolarlo richiede lavoro, passa una funzione: React la chiama una volta e basta.

```file src/dati/useStatoSalvato.js righe=3-7
```

Scrivendo `useState(leggi())` la memoria verrebbe letta a ogni disegno, per niente.

## Nella rubrica

Il provider usa sempre la forma con la funzione:

```file src/dati/ContattiProvider.jsx righe=37-41
```

Tra la richiesta e la risposta del server passa del tempo. `attuali` è l’elenco di quel momento, non quello di quando hai premuto.

:::esercizio Prova tu
Quanto vale `n` dopo un clic su questo pulsante, se parte da 0?

```jsx
<button onClick={() => { setN(n + 5); setN((prima) => prima + 1) }}>{n}</button>
```
???
Vale 6. La prima riga chiede 5, la seconda parte da 5 e aggiunge 1.
:::
