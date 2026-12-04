# Dove mettere lo stato

Quasi tutti i problemi di un’app React nascono da uno stato nel posto sbagliato, oppure scritto due volte. Bastano quattro domande.

## Si può calcolare? Allora non è stato

Qui il totale si ricava dall’elenco. Non serve conservarlo:

```jsx viva
import { useState } from 'react'

const prezzi = { Caffè: 1.4, Tè: 2, Torta: 4.5 }

export default function Bar() {
  const [ordine, setOrdine] = useState([])
  const totale = ordine.reduce((somma, nome) => somma + prezzi[nome], 0)

  return (
    <>
      {Object.keys(prezzi).map((nome) => (
        <button key={nome} onClick={() => setOrdine([...ordine, nome])}>{nome}</button>
      ))}
      <p>{ordine.length} cose, {totale.toFixed(2)} euro</p>
    </>
  )
}
```

Con uno stato `totale` separato, prima o poi qualcuno cambierebbe l’ordine e si dimenticherebbe il totale.

## Chi lo usa?

Se lo usa un componente solo, sta lì dentro. Se serve a due componenti vicini, **sale** nel primo componente che li contiene tutti e due:

```jsx viva
import { useState } from 'react'

const nomi = ['Anna', 'Marco', 'Sara', 'Luca']

function Casella({ testo, alCambio }) {
  return <input value={testo} onChange={(e) => alCambio(e.target.value)} placeholder="Cerca" />
}

function Elenco({ testo }) {
  return <p>{nomi.filter((n) => n.toLowerCase().includes(testo.toLowerCase())).join(', ') || 'Nessuno'}</p>
}

export default function App() {
  const [testo, setTesto] = useState('')
  return (
    <>
      <Casella testo={testo} alCambio={setTesto} />
      <Elenco testo={testo} />
    </>
  )
}
```

I dati scendono con le props, le richieste salgono con le funzioni. Se devono attraversare molti livelli, usa un [contesto](#c28).

## Può contraddirsi?

Due valori come `carico` e `errore` permettono casi assurdi, per esempio «sto caricando e ho già un errore». Un valore solo non può:

```jsx viva
import { useState } from 'react'

export default function Invio() {
  const [fase, setFase] = useState('pronto')

  return (
    <>
      <p>
        {fase === 'pronto' && 'Puoi inviare.'}
        {fase === 'invio' && 'Invio…'}
        {fase === 'errore' && 'Non è partito. Riprova.'}
      </p>
      {['pronto', 'invio', 'errore'].map((f) => (
        <button key={f} onClick={() => setFase(f)}>{f}</button>
      ))}
    </>
  )
}
```

## Deve sopravvivere?

- **Cambiando pagina**: mettilo più in alto, o in un contesto.
- **Ricaricando**: salvalo nel browser, come nel [capitolo 14](#c14).
- **Inviando il link a un amico**: mettilo nell’indirizzo, con `useSearchParams`.
- **Su un altro computer**: serve un server.

## Nella rubrica

| Stato | Dove vive | Perché |
|---|---|---|
| testo cercato | pagina `Contatti` | serve solo lì |
| contatti | `ContattiProvider` | servono a quasi tutte le pagine |
| tema | `App`, salvato nel browser | riguarda tutta l’app |
| contatti trovati | da nessuna parte | si calcolano con `filtraContatti` |

:::esercizio Prova tu
Nella rubrica cerca «anna», apri il suo contatto e torna indietro: la ricerca è vuota. Come la faresti restare?
???
Due modi. Puoi spostare `testo` da `Contatti` a un componente che non sparisce, come `App`. Oppure puoi metterlo nell’indirizzo, e allora funziona anche il pulsante Indietro del browser:

```jsx
const [parametri, setParametri] = useSearchParams()
const testo = parametri.get('cerca') ?? ''

<CampoCerca
  valore={testo}
  alCambio={(nuovo) => setParametri(nuovo ? { cerca: nuovo } : {}, { replace: true })}
/>
```

`replace: true` evita una tappa nella cronologia per ogni lettera scritta.
:::
