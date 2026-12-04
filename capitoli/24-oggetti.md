# Oggetti ed elenchi nello stato

React capisce che qualcosa è cambiato se riceve un oggetto **diverso** da prima. Se modifichi quello che ha già, per lui non è successo niente.

## Il pulsante che non funziona

```jsx viva
import { useState } from 'react'

export default function Spesa() {
  const [voci, setVoci] = useState(['Pane'])

  function aggiungi() {
    voci.push('Latte') // modifica l’elenco che React ha già
    setVoci(voci)
    console.log('Nell’elenco ci sono', voci.length, 'voci')
  }

  return (
    <>
      <button onClick={aggiungi}>Aggiungi latte</button>
      <p>{voci.join(', ')}</p>
    </>
  )
}
```

Le voci aumentano, ma la pagina resta ferma: `setVoci` riceve lo stesso elenco di prima. Premi **Modifica** e sostituisci le prime due righe della funzione con `setVoci([...voci, 'Latte'])`.

## Le operazioni che servono

| Vuoi | Scrivi |
|---|---|
| aggiungere in fondo | `setVoci([...voci, nuova])` |
| aggiungere all’inizio | `setVoci([nuova, ...voci])` |
| togliere | `setVoci(voci.filter((v) => v.id !== id))` |
| cambiare una voce | `setVoci(voci.map((v) => (v.id === id ? { ...v, fatta: true } : v)))` |
| ordinare | `setVoci(voci.toSorted(confronta))` |
| cambiare un dato | `setDati({ ...dati, nome: 'Anna' })` |

`push`, `splice` e `sort` modificano l’elenco: nello stato non si usano. Altri metodi sono nella [tabella JavaScript](#t-js).

## Tutte insieme

```jsx viva
import { useState } from 'react'

export default function Spesa() {
  const [voci, setVoci] = useState([
    { id: 1, nome: 'Pane', presa: false },
    { id: 2, nome: 'Latte', presa: true },
  ])

  const spunta = (id) =>
    setVoci(voci.map((v) => (v.id === id ? { ...v, presa: !v.presa } : v)))

  return (
    <>
      {voci.map((v) => (
        <p key={v.id}>
          <label>
            <input type="checkbox" checked={v.presa} onChange={() => spunta(v.id)} /> {v.nome}
          </label>{' '}
          <button onClick={() => setVoci(voci.filter((x) => x.id !== v.id))}>Togli</button>
        </p>
      ))}
      <button onClick={() => setVoci([...voci, { id: crypto.randomUUID(), nome: 'Uova', presa: false }])}>
        Aggiungi uova
      </button>
    </>
  )
}
```

## Oggetti dentro oggetti

I tre puntini copiano **un livello solo**. Per cambiare una voce più interna, copia ogni livello che la contiene:

```js prova
const contatto = { nome: 'Anna', indirizzo: { citta: 'Trieste', cap: '34121' } }

const nuovo = { ...contatto, indirizzo: { ...contatto.indirizzo, citta: 'Udine' } }

console.log(nuovo.indirizzo)
console.log(contatto.indirizzo.citta)
```

Se i livelli sono tanti, di solito conviene tenere i dati più piatti.

## Nella rubrica

`cambia` copia i dati del modulo e sostituisce la voce della casella che hai toccato:

```file src/componenti/ModuloContatto/ModuloContatto.jsx righe=12-15
```

:::esercizio Prova tu
Nell’esempio della spesa aggiungi un pulsante che segna tutte le voci come prese.
???
```jsx
<button onClick={() => setVoci(voci.map((v) => ({ ...v, presa: true })))}>
  Segna tutto
</button>
```
:::
