# Trovare gli errori

Un errore si trova restringendo il campo, non cambiando righe a caso. Ecco gli strumenti, nell’ordine in cui conviene usarli.

## 1. Leggi il messaggio

Vite mostra gli errori di scrittura sopra la pagina, con file e riga. Quelli che nascono mentre l’app lavora sono nella **console** del browser, che si apre con <kbd>F12</kbd>.

Comincia dalla prima riga del messaggio e dal primo file che hai scritto tu. Poi cerca una parola del messaggio nella [tabella degli errori](#t-errori).

## 2. Guarda i valori

`console.log` risponde a due domande: questo codice viene eseguito? Che cosa contiene la variabile?

```jsx viva
import { useState } from 'react'

const contatti = [{ nome: 'Anna', gruppo: 'Amici' }, { nome: 'Marco', gruppo: 'lavoro' }]

export default function App() {
  const [gruppo, setGruppo] = useState('Lavoro')
  const trovati = contatti.filter((c) => c.gruppo === gruppo)
  console.log({ gruppo, trovati })

  return (
    <>
      <select value={gruppo} onChange={(e) => setGruppo(e.target.value)} aria-label="Gruppo">
        <option>Amici</option>
        <option>Lavoro</option>
      </select>
      <p>{trovati.map((c) => c.nome).join(', ') || 'Nessuno'}</p>
    </>
  )
}
```

Perché in Lavoro non c’è nessuno? Il messaggio mostra `trovati` vuoto, quindi il difetto è nel filtro o nei dati: `lavoro` è scritto con la minuscola.

Le graffe in `console.log({ gruppo })` stampano anche il nome. Per un elenco di oggetti prova `console.table(contatti)`.

## 3. Ferma il codice

Scrivi `debugger` in una riga e lascia aperti gli strumenti del browser: l’esecuzione si ferma lì. Puoi leggere ogni variabile e andare avanti una riga alla volta con <kbd>F10</kbd>.

```jsx
function salva(dati) {
  debugger
  alSalvare(dati)
}
```

## 4. Guarda i componenti

Installa l’estensione **React Developer Tools** nel browser. Aggiunge due schede:

- **Components**: l’albero dei componenti, con props e stato di ognuno. Puoi cambiarli e vedere l’effetto.
- **Profiler**: che cosa si è ridisegnato e quanto tempo ha impiegato.

Se lo stato è giusto e la pagina è sbagliata, il difetto è nel JSX. Se lo stato è già sbagliato, cerca chi lo ha cambiato.

## 5. Guarda le richieste

Nella scheda **Rete** ogni richiesta ha un numero:

| Numero | Significa | Guarda |
|---|---|---|
| 200, 201, 204 | riuscita | la risposta: contiene i dati giusti? |
| 400 | dati non accettati | che cosa hai inviato |
| 404 | indirizzo sbagliato | l’indirizzo in `fetch` |
| 500 | errore nel server | il terminale del server |
| fallita | server spento o rete assente | `npm run server` |

## 6. Dividi a metà

Se non capisci dove sia, togli metà della pagina. L’errore c’è ancora? Allora è nella metà rimasta. In pochi passaggi resta una riga sola.

Con Git puoi chiedere che cosa è cambiato dall’ultima volta che funzionava: `git diff`.

:::esercizio Prova tu
Correggi l’esempio in modo che le maiuscole nei dati non contino.
???
```jsx
const trovati = contatti.filter((c) => c.gruppo.toLowerCase() === gruppo.toLowerCase())
```

Se i dati sono tuoi, è meglio correggerli alla fonte e controllarli quando vengono salvati.
:::
