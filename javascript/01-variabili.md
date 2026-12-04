# Variabili

Una variabile dà un nome a un valore, così lo puoi usare più avanti.

```js prova
const nome = 'Anna'
let chiamate = 0

chiamate = chiamate + 1
console.log(nome, chiamate)
```

- `const` crea un nome che non può ricevere un altro valore. Usalo quasi sempre.
- `let` crea un nome che può cambiare: contatori e cicli.
- `var` è il modo vecchio. Lo incontri nel codice di anni fa, non serve scriverlo.

`const` blocca il nome, non il contenuto. Un oggetto dichiarato con `const` può ancora cambiare dentro:

```js prova
const contatto = { nome: 'Anna' }
contatto.nome = 'Giulia'
console.log(contatto.nome)
```

In React non lo facciamo con i dati dello stato: si lavora su una [copia](#js-spread).

Una variabile esiste solo tra le graffe in cui nasce. Fuori da lì il nome è sconosciuto.
