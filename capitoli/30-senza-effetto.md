# Quando l’effetto non serve

Molti effetti si possono cancellare, e l’app diventa più semplice e più veloce. La domanda è una: **sto parlando con qualcosa fuori da React?** Se la risposta è no, c’è una strada migliore.

## Per calcolare un valore

```jsx viva
import { useEffect, useState } from 'react'

export default function Nome() {
  const [nome, setNome] = useState('Anna')
  const [cognome, setCognome] = useState('Bianchi')
  const [intero, setIntero] = useState('')

  useEffect(() => { setIntero(`${nome} ${cognome}`) }, [nome, cognome])
  console.log('disegno con', intero || 'niente')

  return (
    <>
      <input value={nome} onChange={(e) => setNome(e.target.value)} aria-label="Nome" />
      <input value={cognome} onChange={(e) => setCognome(e.target.value)} aria-label="Cognome" />
      <p>{intero}</p>
    </>
  )
}
```

A ogni lettera il componente si disegna due volte, la prima con il nome vecchio. Basta calcolare:

```jsx viva
import { useState } from 'react'

export default function Nome() {
  const [nome, setNome] = useState('Anna')
  const [cognome, setCognome] = useState('Bianchi')
  const intero = `${nome} ${cognome}`
  console.log('disegno con', intero)

  return (
    <>
      <input value={nome} onChange={(e) => setNome(e.target.value)} aria-label="Nome" />
      <input value={cognome} onChange={(e) => setCognome(e.target.value)} aria-label="Cognome" />
      <p>{intero}</p>
    </>
  )
}
```

Se il calcolo è davvero pesante, aggiungi `useMemo`: lo trovi in [un’app veloce](#c38).

## Per rispondere a un clic

Il codice che parte perché l’utente ha fatto qualcosa va nella funzione dell’evento.

```jsx
// Da evitare: l’effetto deve indovinare perché «inviato» è cambiato
useEffect(() => {
  if (inviato) salva(dati)
}, [inviato, dati])

// Meglio
function invia() {
  salva(dati)
}
```

Nel primo caso, se dopo l’invio cambi ancora i dati, il salvataggio riparte da solo.

## Per ricominciare da capo

Se lo stato deve azzerarsi quando cambia una prop, usa [`key`](#c26). Un effetto che svuota i campi uno per uno ne dimenticherà uno.

## Per avvisare il genitore

```jsx
// Da evitare
useEffect(() => { alCambio(valore) }, [valore, alCambio])

// Meglio: si cambiano insieme, nello stesso momento
function cambia(nuovo) {
  setValore(nuovo)
  alCambio(nuovo)
}
```

Meglio ancora: lo stato vive nel genitore e qui non c’è niente da tenere d’accordo.

## Quando serve davvero

- timer e animazioni;
- eventi di `window` o di una libreria esterna;
- comandi del browser, come `showModal()` o il titolo della scheda;
- richieste a un server quando la pagina si apre, con le attenzioni del [prossimo capitolo](#c31).

## Nella rubrica

Gli effetti sono quattro: tema, memoria del browser, finestra, primo caricamento. Ricerca, conteggio, preferiti ed errori del modulo si calcolano o rispondono a un evento.

:::esercizio Prova tu
Questo effetto si può togliere?

```jsx
const [preferiti, setPreferiti] = useState([])
useEffect(() => {
  setPreferiti(contatti.filter((c) => c.preferito))
}, [contatti])
```
???
Sì. I preferiti si ricavano dai contatti, quindi basta una riga:

```jsx
const preferiti = contatti.filter((c) => c.preferito)
```
:::
