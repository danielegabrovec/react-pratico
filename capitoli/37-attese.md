# Attese: Suspense, lazy e use

`Suspense` dice che cosa mostrare mentre qualcosa non è pronto. Può essere un pezzo di codice da scaricare oppure un dato.

## Scaricare una pagina solo quando serve

`lazy` rimanda l’arrivo di un componente. Qui il ritardo è finto:

```jsx viva
import { lazy, Suspense, useState } from 'react'

const Grafico = lazy(async () => {
  await new Promise((r) => setTimeout(r, 1500))
  return { default: () => <p>Ecco il grafico.</p> }
})

export default function App() {
  const [aperto, setAperto] = useState(false)
  return (
    <>
      <button onClick={() => setAperto(true)}>Mostra il grafico</button>
      {aperto && (
        <Suspense fallback={<p>Scarico…</p>}>
          <Grafico />
        </Suspense>
      )}
    </>
  )
}
```

In un progetto vero `lazy` contiene un `import`, e Vite prepara un file a parte:

```jsx
const Impostazioni = lazy(() => import('./pagine/Impostazioni/Impostazioni.jsx'))
```

## Leggere una promessa

`use` legge il risultato di una richiesta. Finché non arriva, React mostra il `fallback` del `Suspense` più vicino:

```jsx viva
import { Suspense, use, useState } from 'react'

const leggi = () => fetch('/api/contatti').then((r) => r.json())

function Nomi({ promessa }) {
  const contatti = use(promessa)
  return <p>{contatti.map((c) => c.nome).join(', ')}</p>
}

export default function App() {
  const [promessa, setPromessa] = useState(leggi)
  return (
    <>
      <button onClick={() => setPromessa(leggi())}>Ricarica</button>
      <Suspense fallback={<p>Carico…</p>}>
        <Nomi promessa={promessa} />
      </Suspense>
    </>
  )
}
```

`Nomi` non ha stati né effetti: è scritto come se il dato ci fosse già.

:::attenzione La promessa nasce fuori
Se `Nomi` creasse la promessa da sé, a ogni disegno ne partirebbe una nuova e l’attesa non finirebbe mai. Creala in un componente più in alto, in un evento o con una libreria.
:::

Se la richiesta fallisce, l’errore arriva alla [protezione](#c36) più vicina. Le due cose si usano in coppia:

```jsx
<Protezione>
  <Suspense fallback={<p>Carico…</p>}>
    <Contatti />
  </Suspense>
</Protezione>
```

## Un’attesa per ogni parte

Con un solo `Suspense` tutto aspetta la parte più lenta. Con più `Suspense` ogni parte compare quando è pronta:

```jsx viva
import { lazy, Suspense } from 'react'

const pronto = (testo, ms) => lazy(async () => {
  await new Promise((r) => setTimeout(r, ms))
  return { default: () => <p>{testo}</p> }
})
const Profilo = pronto('Profilo di Anna', 800)
const Chiamate = pronto('Ultime chiamate', 2600)

export default function App() {
  return (
    <>
      <Suspense fallback={<p>Carico il profilo…</p>}><Profilo /></Suspense>
      <Suspense fallback={<p>Carico le chiamate…</p>}><Chiamate /></Suspense>
    </>
  )
}
```

## Nella rubrica

L’app è piccola e si scarica tutta insieme. Se `Impostazioni` crescesse, basterebbe la riga con `lazy` in `App.jsx` e un `Suspense` attorno a `Outlet`.

:::esercizio Prova tu
Nel secondo esempio, premendo **Ricarica** i nomi spariscono per un attimo. Falli restare finché arrivano quelli nuovi.
???
Segna il cambio come non urgente con `startTransition`: React tiene la pagina com’è finché il nuovo contenuto è pronto.

```jsx
import { startTransition } from 'react'

<button onClick={() => startTransition(() => setPromessa(leggi()))}>Ricarica</button>
```
:::
