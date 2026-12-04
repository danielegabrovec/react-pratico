# Ricorda i dati nel browser

Aggiungi un contatto, ricarica la pagina: è sparito. Lo stato di React vive finché la pagina è aperta. Il browser però ha un cassetto che resta, e si chiama `localStorage`.

## Un hook scritto da noi

```file src/dati/useStatoSalvato.js
```

Si usa come `useState`, ma in più salva. Vediamolo pezzo per pezzo.

1. La funzione dentro `useState(() => …)` viene eseguita solo la prima volta. Legge il cassetto: se è vuoto usa il valore iniziale.
2. `localStorage` conserva soltanto testo. `JSON.stringify` trasforma i dati in testo, `JSON.parse` fa il contrario. È spiegato in [JSON](#js-json).
3. `useEffect` salva ogni volta che il valore cambia.
4. Le quadre nel `return` restituiscono due valori, proprio come fa `useState`.

Altri esempi da copiare sono in [hook personali](#c34).

## Una riga cambiata

```file src/dati/ContattiProvider.jsx righe=1-12
```

Al posto di `useState` c’è `useStatoSalvato`. Il resto dell’app non si accorge di niente: è il vantaggio di avere i dati in un posto solo.

:::nota L’app qui accanto riparte da zero
Nel libro il cassetto si svuota quando cambi capitolo o premi Ricomincia. Sul tuo computer, invece, i contatti restano.
:::

## I limiti di `localStorage`

- I dati restano in **quel** browser su **quel** computer. Dal telefono non li vedi.
- Se l’utente cancella i dati di navigazione, li perde.
- Chiunque usi quel browser può leggerli: non metterci mai una password.

Va benissimo per le preferenze, come il tema. Per i contatti serve un database, ed è il prossimo passo.

:::esercizio Prova tu
Fai ricordare alla pagina Contatti l’ultima ricerca.
???
In `Contatti.jsx` sostituisci `useState('')` con:

```js
const [testo, setTesto] = useStatoSalvato('rubrica-ricerca', '')
```

Aggiungi l’importazione da `'../../dati/useStatoSalvato.js'` e togli quella di `useState`.
:::
