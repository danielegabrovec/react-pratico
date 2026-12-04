# Elenchi

Un elenco, in inglese *array*, tiene i valori in ordine. Il primo ha posizione 0.

```js prova
const nomi = ['Anna', 'Marco', 'Giulia']
console.log(nomi[0], nomi.length, nomi.at(-1))
```

## I metodi che usa la rubrica

```js prova
const contatti = [
  { id: 1, nome: 'Marco', preferito: false },
  { id: 2, nome: 'Anna', preferito: true },
  { id: 3, nome: 'Giulia', preferito: true },
]

console.log(contatti.map((c) => c.nome))
console.log(contatti.filter((c) => c.preferito).length)
console.log(contatti.find((c) => c.id === 3))
console.log(contatti.some((c) => c.nome === 'Luca'))
console.log(contatti.map((c) => c.nome).toSorted())
```

- `map` trasforma ogni valore e restituisce un elenco lungo uguale.
- `filter` tiene solo quelli per cui la risposta è vera.
- `find` restituisce il primo che corrisponde, oppure `undefined`.
- `some` risponde se ce n’è almeno uno.
- `toSorted` restituisce una copia ordinata.

Nessuno di questi modifica l’elenco originale. Invece `push`, `splice` e `sort` lo modificano: non usarli sui dati dello stato di React.

## Uno dopo l’altro

```js prova
const prezzi = [12, 5, 30, 8]

const totale = prezzi
  .filter((p) => p < 20)
  .reduce((somma, p) => somma + p, 0)

console.log(totale)
```
