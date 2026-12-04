# Un’app veloce

React è veloce quasi sempre, senza fare niente. Quando un’app rallenta la causa di solito è una sola: prima la trovi, poi la curi.

## Una casella lenta

Ogni riga di questo elenco impiega apposta un millesimo di secondo. Scrivi un numero:

```jsx viva alto=220
import { useState } from 'react'

function Riga({ n }) {
  const fine = performance.now() + 1
  while (performance.now() < fine) { /* lavoro finto */ }
  return <li>Riga {n}</li>
}

function Elenco({ cerca }) {
  const righe = Array.from({ length: 150 }, (_, i) => i + 1).filter((n) => String(n).includes(cerca))
  return <ul>{righe.slice(0, 150).map((n) => <Riga key={n} n={n} />)}</ul>
}

export default function App() {
  const [testo, setTesto] = useState('')
  return (
    <>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} placeholder="Scrivi un numero" />
      <Elenco cerca={testo} />
    </>
  )
}
```

La lettera compare solo quando tutte le righe sono pronte.

## Due modifiche

```jsx viva alto=220
import { memo, useDeferredValue, useState } from 'react'

function Riga({ n }) {
  const fine = performance.now() + 1
  while (performance.now() < fine) { /* lavoro finto */ }
  return <li>Riga {n}</li>
}

const Elenco = memo(function Elenco({ cerca }) {
  const righe = Array.from({ length: 150 }, (_, i) => i + 1).filter((n) => String(n).includes(cerca))
  return <ul>{righe.map((n) => <Riga key={n} n={n} />)}</ul>
})

export default function App() {
  const [testo, setTesto] = useState('')
  const calmo = useDeferredValue(testo)
  return (
    <>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} placeholder="Scrivi un numero" />
      <Elenco cerca={calmo} />
    </>
  )
}
```

- **`memo`** salta il disegno se le props sono uguali a prima.
- **`useDeferredValue`** aggiorna la casella subito e l’elenco appena c’è tempo.

Da sole non bastano: senza `memo` l’elenco si ridisegnerebbe comunque, insieme ad `App`.

## Che cosa rallenta, in ordine

| Causa | Cura |
|---|---|
| uno stato troppo in alto ridisegna tutta l’app | spostalo vicino a chi lo usa |
| effetti che cambiano lo stato e fanno ridisegnare | [toglili](#c30) |
| migliaia di righe nella pagina | mostrane una parte: a pagine, o solo quelle visibili |
| un calcolo pesante a ogni disegno | `useMemo` |
| un componente pesante con le stesse props | `memo` |
| troppo codice da scaricare | [`lazy`](#c37) |
| immagini enormi | misure giuste e `loading="lazy"` |

## useMemo e useCallback

`memo` confronta le props con quelle di prima. Un oggetto o una funzione scritti nel componente sono nuovi a ogni disegno, quindi risultano sempre diversi. Per conservarli servono questi due hook:

```jsx
const ordinati = useMemo(() => contatti.toSorted(confronta), [contatti])
const elimina = useCallback((id) => invia({ tipo: 'elimina', id }), [invia])
```

Senza `memo`, o senza un calcolo davvero lungo, aggiungono solo righe.

## React Compiler lo fa per te

È un’aggiunta ufficiale che inserisce da sola queste ottimizzazioni durante la costruzione dell’app. In un progetto nuovo si sceglie il modello già pronto:

```terminale
npm create vite@latest rubrica -- --template react-compiler
```

In un progetto che esiste:

```terminale
npm install -D @rolldown/plugin-babel @babel/core babel-plugin-react-compiler
```

```js
// vite.config.js
import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
})
```

Se il file contiene già `server` o altre voci, conservale. Il compilatore funziona bene con componenti che rispettano la regola del [capitolo 22](#c22): niente modifiche durante il disegno.

## Misura

Nell’estensione React Developer Tools, la scheda **Profiler** registra che cosa si ridisegna e quanto tempo impiega. Prova sempre la versione finale, con `npm run build` e `npm run preview`: quella di sviluppo è molto più lenta.

:::esercizio Prova tu
Nel primo esempio togli il ritardo finto da `Riga`. Serve ancora `memo`?
???
No. Centocinquanta righe normali si disegnano in un attimo. Le ottimizzazioni si aggiungono dopo aver visto un rallentamento, non prima.
:::
