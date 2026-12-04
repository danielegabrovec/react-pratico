# Moduli con le azioni

Nel [capitolo 12](#c12) il modulo tiene ogni casella nello stato. React 19 offre anche una strada più corta: dai al modulo una funzione `async` e React segue l’attesa per te.

## Un modulo con un’azione

```jsx viva
import { useActionState } from 'react'

async function iscrivi(prima, modulo) {
  await new Promise((r) => setTimeout(r, 800)) // il server ci pensa
  const email = modulo.get('email')
  return email.includes('@') ? { ok: `Iscritto: ${email}` } : { errore: 'Manca la chiocciola.', email }
}

export default function Iscrizione() {
  const [esito, azione, inCorso] = useActionState(iscrivi, {})

  return (
    <form action={azione}>
      <label>Email <input name="email" defaultValue={esito.email} /></label>
      <button disabled={inCorso}>{inCorso ? 'Invio…' : 'Iscriviti'}</button>
      {esito.errore && <p role="alert">{esito.errore}</p>}
      {esito.ok && <p role="status">{esito.ok}</p>}
    </form>
  )
}
```

- `modulo` contiene tutte le caselle che hanno un `name`.
- Ciò che la funzione restituisce diventa `esito`.
- `inCorso` è vero finché la funzione non ha finito.

Alla fine React svuota le caselle. Se c’è un errore, restituisci anche il valore scritto e rimettilo con `defaultValue`: l’utente non deve ricominciare.

## Un pulsante che sa aspettare

`useFormStatus` legge lo stato del modulo **che lo contiene**. Il pulsante funziona in qualsiasi modulo, senza props:

```jsx viva
import { useFormStatus } from 'react-dom'

function Invia({ children }) {
  const { pending } = useFormStatus()
  return <button disabled={pending}>{pending ? 'Un momento…' : children}</button>
}

async function salva(modulo) {
  await new Promise((r) => setTimeout(r, 900))
  console.log('Salvato', modulo.get('nome'))
}

export default function App() {
  return (
    <form action={salva}>
      <input name="nome" aria-label="Nome" defaultValue="Anna" />
      <Invia>Salva</Invia>
    </form>
  )
}
```

## Mostrare subito il risultato

Con una rete lenta la stella dei preferiti sembra rotta. `useOptimistic` mostra il valore atteso finché l’azione è in corso, poi torna a quello vero. Premi più volte: il server finto rifiuta la terza richiesta.

```jsx viva
import { useOptimistic, useState } from 'react'

let richieste = 0
async function salva(valore) {
  await new Promise((r) => setTimeout(r, 1000))
  if (++richieste === 3) throw new Error('Il server non risponde.')
  return valore
}

export default function Stella() {
  const [preferito, setPreferito] = useState(false)
  const [mostrato, anticipa] = useOptimistic(preferito)
  const [errore, setErrore] = useState('')

  async function cambia() {
    anticipa(!preferito)
    setErrore('')
    try {
      setPreferito(await salva(!preferito))
    } catch (e) {
      setErrore(e.message)
    }
  }

  return (
    <form action={cambia}>
      <button>{mostrato ? '★ Preferito' : '☆ Aggiungi'}</button>
      {errore && <span role="alert"> {errore}</span>}
    </form>
  )
}
```

Al terzo tentativo la stella cambia e poi torna com’era, con una spiegazione.

## Quale strada scegliere

| Serve | Strada |
|---|---|
| inviare dati e aspettare la risposta | azione |
| controllare mentre l’utente scrive | stato, come in `ModuloContatto` |
| una casella che dipende da un’altra | stato |
| usare il modulo anche prima che arrivi il JavaScript | azione, con un framework |

:::esercizio Prova tu
Nella rubrica fai rispondere subito la stella di `SchedaContatto`.
???
```jsx
const [preferito, anticipa] = useOptimistic(contatto.preferito)

async function cambia() {
  anticipa(!contatto.preferito)
  await cambiaPreferito(contatto.id)
}
```

Il pulsante va dentro `<form action={cambia}>`, diventa `type="submit"` e usa `preferito` al posto di `contatto.preferito`.
:::
