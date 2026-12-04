# `key` azzera lo stato

React riconosce un componente dal **posto** che occupa. Se nello stesso posto ce n’è uno dello stesso tipo, per lui è sempre quello, e conserva il suo stato.

## La nota che cambia padrone

Scrivi una nota per Anna, poi premi Marco:

```jsx viva
import { useState } from 'react'

function Nota({ nome }) {
  const [testo, setTesto] = useState('')
  return (
    <label>
      Nota per {nome}: <input value={testo} onChange={(e) => setTesto(e.target.value)} />
    </label>
  )
}

export default function App() {
  const [nome, setNome] = useState('Anna')
  return (
    <>
      <button onClick={() => setNome('Anna')}>Anna</button>
      <button onClick={() => setNome('Marco')}>Marco</button>
      <p><Nota nome={nome} /></p>
    </>
  )
}
```

La nota resta, e adesso sembra scritta per Marco. Premi **Modifica** e scrivi `<Nota key={nome} nome={nome} />`: con una `key` diversa React butta via il componente e ne crea uno nuovo, vuoto.

## Negli elenchi

`key` serve allo stesso scopo: dice **chi** è ogni elemento, anche se cambia posto. Scrivi qualcosa accanto ad Anna, poi togli il primo:

```jsx viva
import { useState } from 'react'

export default function Elenco() {
  const [nomi, setNomi] = useState(['Anna', 'Marco', 'Sara'])

  return (
    <>
      <button onClick={() => setNomi(nomi.slice(1))}>Togli il primo</button>
      {nomi.map((nome, i) => (
        <p key={i}>{nome} <input aria-label={nome} /></p>
      ))}
    </>
  )
}
```

La casella di Anna passa a Marco, perché `i` è la posizione e la prima posizione esiste ancora. Con `key={nome}` la casella sparisce insieme ad Anna.

:::attenzione Che cosa va bene come `key`
Un codice che appartiene al dato, come `contatto.id`. La posizione va bene solo se l’elenco non cambia mai. `Math.random()` non va mai bene: a ogni disegno butta via tutto.
:::

## Nella rubrica

`ModuloContatto` copia i dati iniziali nel suo stato. Se passi dalla modifica di un contatto a quella di un altro, deve ricominciare:

```file src/pagine/Modifica/Modifica.jsx righe=22-31
```

Senza `key` vedresti i dati del contatto di prima, e salvando finirebbero su quello sbagliato.

:::esercizio Prova tu
Aggiungi un pulsante che svuota il modulo `Nuovo` senza toccare `ModuloContatto`.
???
In `Nuovo.jsx`:

```jsx
const [tentativo, setTentativo] = useState(0)

<ModuloContatto key={tentativo} iniziale={contattoVuoto} testoBottone="Aggiungi contatto" alSalvare={salva} />
<Bottone variante="leggero" onClick={() => setTentativo(tentativo + 1)}>Svuota</Bottone>
```
:::
