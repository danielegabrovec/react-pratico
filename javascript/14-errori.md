# Errori: `try`, `catch`, `throw`

Quando il codice non può proseguire, JavaScript lancia un errore. Se nessuno lo raccoglie, quella parte del programma si ferma.

```js prova
try {
  const dati = JSON.parse('questo non è JSON')
  console.log(dati)
} catch (problema) {
  console.log('Il file non è valido')
  console.log(problema.name)
} finally {
  console.log('Questo succede sempre')
}
```

- `try` contiene il codice che può fallire.
- `catch` viene eseguito solo in caso di errore, e lo riceve.
- `finally` viene eseguito in ogni caso: utile per togliere la scritta «Carico…».

## Lanciare un errore

```js prova
function dividi(a, b) {
  if (b === 0) throw new Error('Non si può dividere per zero')
  return a / b
}

try {
  console.log(dividi(10, 2))
  console.log(dividi(10, 0))
} catch (problema) {
  console.log(problema.message)
}
```

`throw` ferma la funzione e passa il problema a chi l’ha chiamata.

Non lasciare mai un `catch` vuoto: l’errore sparisce e tu non capisci perché l’app non funziona. Mostra almeno un messaggio.
