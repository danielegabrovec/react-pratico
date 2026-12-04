# Effetti: collegarsi e scollegarsi

Un effetto tiene il componente d’accordo con qualcosa che sta **fuori da React**: un timer, la finestra del browser, un server, una libreria. Ha sempre due metà: come ci si collega e come ci si scollega.

## Le due metà

Cambia stanza e leggi i messaggi:

```jsx viva
import { useEffect, useState } from 'react'

function Stanza({ nome }) {
  useEffect(() => {
    console.log('Entro in', nome)
    return () => console.log('Esco da', nome)
  }, [nome])

  return <p>Sei in {nome}</p>
}

export default function App() {
  const [nome, setNome] = useState('cucina')
  return (
    <>
      <button onClick={() => setNome('cucina')}>Cucina</button>
      <button onClick={() => setNome('salotto')}>Salotto</button>
      <Stanza nome={nome} />
    </>
  )
}
```

La funzione restituita è la **pulizia**. React la chiama prima di ripetere l’effetto e quando il componente sparisce.

## L’elenco finale non si sceglie a piacere

Contiene i valori che l’effetto usa e che possono cambiare: props, stato e ciò che ne ricavi.

| Scrivi | L’effetto parte |
|---|---|
| `[nome]` | all’inizio, e quando `nome` cambia |
| `[]` | all’inizio, perché non usa valori che cambiano |
| niente | dopo ogni disegno: quasi sempre è un errore |

Se dimentichi un valore, l’effetto continua a lavorare con quello vecchio. `npm run lint` se ne accorge e scrive `missing dependency`.

## Perché parte due volte

Durante lo sviluppo `StrictMode` collega, scollega e ricollega subito. Così scopri se la pulizia manca:

```jsx viva stretta
import { useEffect, useState } from 'react'

export default function Orologio() {
  const [secondi, setSecondi] = useState(0)

  useEffect(() => {
    console.log('Accendo il timer')
    const timer = setInterval(() => setSecondi((s) => s + 1), 1000)
    return () => {
      console.log('Spengo il timer')
      clearInterval(timer)
    }
  }, [])

  return <p>{secondi}</p>
}
```

Premi **Modifica** e cancella la riga con `clearInterval`: i secondi avanzano di due alla volta, perché i timer accesi sono due. Nell’app pubblicata l’effetto parte una volta sola, ma l’errore tornerebbe ogni volta che il componente sparisce e ricompare.

## Leggere un valore senza ripartire

A volte l’effetto usa un valore, ma non deve ripetersi quando cambia. `useEffectEvent` crea una funzione che legge sempre il valore più recente:

```jsx viva
import { useEffect, useEffectEvent, useState } from 'react'

export default function Passi() {
  const [passo, setPasso] = useState(1)
  const [totale, setTotale] = useState(0)
  const avanza = useEffectEvent(() => setTotale((t) => t + passo))

  useEffect(() => {
    const timer = setInterval(() => avanza(), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <p>Totale: {totale}</p>
      <button onClick={() => setPasso(passo + 1)}>Ogni secondo +{passo}</button>
    </>
  )
}
```

Puoi aumentare il passo quanto vuoi: il timer non riparte mai da capo.

## Nella rubrica

`Finestra` tiene d’accordo la prop `aperta` e il tag `<dialog>` del browser:

```file src/componenti/Finestra/Finestra.jsx righe=4-13
```

:::esercizio Prova tu
Scrivi un componente che mostra se il computer è collegato a internet. Servono `navigator.onLine` e gli eventi `online` e `offline`.
???
```jsx viva
import { useEffect, useState } from 'react'

export default function Rete() {
  const [collegato, setCollegato] = useState(navigator.onLine)

  useEffect(() => {
    const controlla = () => setCollegato(navigator.onLine)
    addEventListener('online', controlla)
    addEventListener('offline', controlla)
    return () => {
      removeEventListener('online', controlla)
      removeEventListener('offline', controlla)
    }
  }, [])

  return <p>{collegato ? 'Collegato' : 'Senza rete'}</p>
}
```
:::
