# useReducer

Quando molte funzioni cambiano lo stesso stato, conviene raccoglierle in un posto solo. `useReducer` fa questo: una funzione riceve lo stato e **che cosa è successo**, e restituisce lo stato nuovo.

## Una funzione per tutte le modifiche

```jsx viva
import { useReducer } from 'react'

function cambiaSpesa(voci, azione) {
  switch (azione.tipo) {
    case 'aggiungi':
      return [...voci, { id: crypto.randomUUID(), nome: azione.nome, presa: false }]
    case 'spunta':
      return voci.map((v) => (v.id === azione.id ? { ...v, presa: !v.presa } : v))
    case 'togliPrese':
      return voci.filter((v) => !v.presa)
    default:
      throw new Error(`Azione sconosciuta: ${azione.tipo}`)
  }
}

export default function Spesa() {
  const [voci, invia] = useReducer(cambiaSpesa, [{ id: '1', nome: 'Pane', presa: false }])

  return (
    <>
      <button onClick={() => invia({ tipo: 'aggiungi', nome: 'Latte' })}>Aggiungi latte</button>
      <button onClick={() => invia({ tipo: 'togliPrese' })}>Togli le prese</button>
      {voci.map((v) => (
        <p key={v.id}>
          <label>
            <input type="checkbox" checked={v.presa} onChange={() => invia({ tipo: 'spunta', id: v.id })} /> {v.nome}
          </label>
        </p>
      ))}
    </>
  )
}
```

- `cambiaSpesa` è il **reducer**. Sta fuori dal componente e non usa niente di React.
- `invia` gli manda un’**azione**: un oggetto con il tipo e i dati che servono.
- Il componente dice che cosa è successo. Come cambia lo stato lo sa solo il reducer.

Valgono le regole dello stato: il reducer restituisce oggetti nuovi e non modifica quelli vecchi.

## È facile da provare

Il reducer è una funzione normale, quindi puoi controllarlo senza aprire l’app:

```js prova
function conta(n, azione) {
  if (azione.tipo === 'più') return n + 1
  if (azione.tipo === 'azzera') return 0
  throw new Error(`Azione sconosciuta: ${azione.tipo}`)
}

const azioni = [{ tipo: 'più' }, { tipo: 'più' }, { tipo: 'azzera' }, { tipo: 'più' }]
console.log(azioni.reduce(conta, 0))
```

Il metodo `reduce` degli elenchi lavora allo stesso modo. Da qui viene il nome.

## useState o useReducer?

| Usa `useState` se | Usa `useReducer` se |
|---|---|
| il valore è semplice | lo stato ha più parti che cambiano insieme |
| lo cambi in uno o due punti | lo cambi da molti punti |
| la modifica sta in una riga | vuoi provare le regole da sole |

Nella rubrica `useState` basta: ogni modifica passa dal server, che decide il risultato.

:::esercizio Prova tu
Aggiungi l’azione `rinomina`, che cambia il nome di una voce.
???
Nel reducer:

```js
case 'rinomina':
  return voci.map((v) => (v.id === azione.id ? { ...v, nome: azione.nome } : v))
```

E per usarla: `invia({ tipo: 'rinomina', id: v.id, nome: 'Pane integrale' })`.
:::
