# Un’app per tutti

C’è chi usa la tastiera, chi ascolta la pagina, chi ingrandisce i caratteri. Un’app accessibile funziona per loro e diventa più chiara per tutti.

## Usa il tag giusto

Premi <kbd>Tab</kbd> più volte, poi <kbd>Invio</kbd>:

```jsx viva
export default function App() {
  return (
    <>
      <div onClick={() => console.log('div')} style={{ display: 'inline-block', padding: 8, background: '#8fa5b355' }}>
        Finto pulsante
      </div>{' '}
      <button onClick={() => console.log('button')}>Pulsante vero</button>
    </>
  )
}
```

Il finto pulsante non si raggiunge con la tastiera, e un lettore di schermo lo legge come testo. Per un’azione usa `button`, per cambiare pagina usa `Link`.

## Ogni cosa ha un nome

```jsx viva
import { useId, useState } from 'react'

export default function Iscrizione() {
  const id = useId()
  const [email, setEmail] = useState('anna')
  const errore = email.includes('@') ? '' : 'Manca la chiocciola.'

  return (
    <>
      <label htmlFor={id}>Email</label>{' '}
      <input id={id} value={email} onChange={(e) => setEmail(e.target.value)}
        aria-invalid={Boolean(errore)} aria-describedby={`${id}-errore`} />
      <p id={`${id}-errore`}>{errore}</p>
      <button aria-label="Cancella il testo" onClick={() => setEmail('')}>✕</button>
    </>
  )
}
```

- `label` dà il nome alla casella. Il `placeholder` non basta, perché sparisce.
- `aria-describedby` fa leggere anche l’errore.
- `aria-label` serve quando il pulsante ha solo un disegno.

## Di’ che cosa è cambiato

Chi non vede lo schermo non sa che l’elenco si è accorciato. `role="status"` fa leggere il testo quando cambia:

```jsx viva
import { useState } from 'react'

const nomi = ['Anna', 'Marco', 'Sara', 'Luca']

export default function Ricerca() {
  const [testo, setTesto] = useState('')
  const trovati = nomi.filter((n) => n.toLowerCase().includes(testo.toLowerCase()))

  return (
    <>
      <input value={testo} onChange={(e) => setTesto(e.target.value)} aria-label="Cerca un contatto" />
      <p role="status">{trovati.length} contatti trovati</p>
      <ul>{trovati.map((n) => <li key={n}>{n}</li>)}</ul>
    </>
  )
}
```

Il paragrafo deve esserci già dall’inizio: cambia solo il testo.

## Cambiare pagina

React Router non ricarica la pagina, quindi il lettore di schermo non annuncia niente. Porta il fuoco sul titolo nuovo:

```jsx
function Pagina({ titolo, azioni, children }) {
  const testa = useRef(null)
  useEffect(() => { testa.current.focus() }, [titolo])

  return (
    <section>
      <h1 ref={testa} tabIndex={-1}>{titolo}</h1>
      {azioni}
      {children}
    </section>
  )
}
```

`tabIndex={-1}` permette di dare il fuoco dal codice senza aggiungere una tappa al tasto <kbd>Tab</kbd>.

## Cinque prove che bastano

1. Usa l’app solo con la tastiera: raggiungi tutto? Vedi sempre dove sei?
2. Ingrandisci al 200%: il testo si legge ancora?
3. Togli i colori: un errore si capisce anche dalle parole?
4. Attiva l’Assistente vocale di Windows con <kbd>Ctrl</kbd> + <kbd>Win</kbd> + <kbd>Invio</kbd> e chiudi gli occhi.
5. In Chrome apri gli strumenti con <kbd>F12</kbd>, scheda **Lighthouse**, e controlla l’accessibilità.

## Nella rubrica

La stella dice il suo nome e se è accesa:

```file src/componenti/SchedaContatto/SchedaContatto.jsx righe=24-32
```

:::esercizio Prova tu
Trova nella rubrica un altro punto pensato per chi ascolta la pagina.
???
Ce ne sono diversi: `role="status"` nel conteggio dei contatti, `role="alert"` in `Avviso`, `aria-label` sulle linguette delle lettere, `aria-hidden` sull’avatar, che altrimenti leggerebbe due iniziali senza senso.
:::
