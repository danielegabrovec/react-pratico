# Richieste che si superano

Le risposte di un server non arrivano per forza nell’ordine in cui le hai chieste. Se cerchi mentre scrivi, può vincere la risposta sbagliata.

## Il difetto, dal vivo

Questo server finto è più lento con le parole corte. Scrivi in fretta `an`, poi aspetta:

```jsx viva
import { useEffect, useState } from 'react'

const nomi = ['Anna', 'Andrea', 'Luca', 'Sara', 'Marta']
async function cerca(testo) {
  await new Promise((r) => setTimeout(r, testo.length === 1 ? 2000 : 400))
  return nomi.filter((n) => n.toLowerCase().includes(testo.toLowerCase()))
}

export default function Ricerca() {
  const [testo, setTesto] = useState('')
  const [trovati, setTrovati] = useState([])

  useEffect(() => {
    if (testo) cerca(testo).then(setTrovati)
  }, [testo])

  return (
    <>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} placeholder="Scrivi an" />
      <p>Per «{testo}»: {trovati.join(', ')}</p>
    </>
  )
}
```

Prima compaiono Anna e Andrea, poi arriva in ritardo la risposta per `a` e copre quella giusta.

## La cura è nella pulizia

Quando il testo cambia, la pulizia segna la vecchia richiesta come scaduta. La sua risposta non conta più:

```jsx viva
import { useEffect, useState } from 'react'

const nomi = ['Anna', 'Andrea', 'Luca', 'Sara', 'Marta']
async function cerca(testo) {
  await new Promise((r) => setTimeout(r, testo.length === 1 ? 2000 : 400))
  return nomi.filter((n) => n.toLowerCase().includes(testo.toLowerCase()))
}

export default function Ricerca() {
  const [testo, setTesto] = useState('')
  const [trovati, setTrovati] = useState([])

  useEffect(() => {
    if (!testo) return
    let valida = true
    cerca(testo).then((risposta) => valida && setTrovati(risposta))
    return () => { valida = false }
  }, [testo])

  return (
    <>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} placeholder="Scrivi an" />
      <p>Per «{testo}»: {trovati.join(', ')}</p>
    </>
  )
}
```

Con `fetch` puoi anche fermare davvero la richiesta:

```jsx
useEffect(() => {
  const comando = new AbortController()
  fetch(`/api/contatti?cerca=${encodeURIComponent(testo)}`, { signal: comando.signal })
    .then((r) => r.json())
    .then(setTrovati)
    .catch((e) => { if (e.name !== 'AbortError') setErrore(e.message) })
  return () => comando.abort()
}, [testo])
```

## Tre stati, sempre

Ogni richiesta può essere in attesa, fallita o riuscita. Se manca uno dei tre, l’utente resta davanti a una pagina vuota:

```jsx viva
import { useEffect, useState } from 'react'

export default function Contatti() {
  const [stato, setStato] = useState({ fase: 'attesa' })

  useEffect(() => {
    let valida = true
    fetch('/api/contatti')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Errore ${r.status}`))))
      .then((dati) => valida && setStato({ fase: 'pronto', dati }))
      .catch((e) => valida && setStato({ fase: 'errore', testo: e.message }))
    return () => { valida = false }
  }, [])

  if (stato.fase === 'attesa') return <p>Carico…</p>
  if (stato.fase === 'errore') return <p role="alert">{stato.testo}</p>
  return <p>{stato.dati.map((c) => c.nome).join(', ')}</p>
}
```

## Nella rubrica

I contatti si caricano una volta e poi si cercano nel browser: le risposte non possono superarsi. Resta un caso piccolo: se premi due volte in fretta la stella, partono due richieste uguali, perché la seconda non sa ancora della prima. La soluzione è in [moduli con le azioni](#c35).

Se un’app fa molte richieste, conviene una libreria che pensa a tutto questo. Ne parla [l’ultimo capitolo](#c43).

:::esercizio Prova tu
Evita di chiedere a ogni lettera: aspetta che l’utente si fermi per 300 millesimi di secondo.
???
Fai partire la richiesta da un timer, e nella pulizia ferma anche quello:

```jsx
useEffect(() => {
  if (!testo) return
  let valida = true
  const timer = setTimeout(() => {
    cerca(testo).then((risposta) => valida && setTrovati(risposta))
  }, 300)
  return () => { valida = false; clearTimeout(timer) }
}, [testo])
```
:::
