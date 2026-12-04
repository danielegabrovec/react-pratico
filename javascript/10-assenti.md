# Valori assenti: `?.` e `??`

A volte un dato non c’è. `undefined` significa «mai indicato», `null` significa «vuoto apposta».

```js prova
const contatto = undefined
console.log(contatto.nome)
```

Questo errore è uno dei più frequenti in React: capita quando i dati non sono ancora arrivati.

## `?.` si ferma senza errore

```js prova
const contatto = undefined
console.log(contatto?.nome)
console.log({ nome: 'Anna' }?.nome)
```

## `??` offre un ricambio

```js prova
console.log(undefined ?? 'Senza nome')
console.log(0 ?? 10)
console.log(0 || 10)
```

`??` usa il ricambio solo con `null` e `undefined`. `||` lo usa anche con `0` e con il testo vuoto, che spesso sono valori validi.
