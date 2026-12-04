# Funzioni

Una funzione è un blocco di codice con un nome. Riceve dei valori, lavora e ne restituisce uno.

```js prova
function saluta(nome) {
  return `Ciao, ${nome}!`
}

console.log(saluta('Anna'))
console.log(saluta('Marco'))
```

`nome` è un **parametro**: il posto in cui arriva il valore. `return` consegna il risultato e ferma la funzione. Senza `return` il risultato è `undefined`.

Un componente React è proprio questo: una funzione che restituisce un pezzo di pagina.

## Usare il nome o chiamarla

`saluta` è la funzione. `saluta('Anna')` è il suo risultato. La differenza conta molto quando consegni una funzione a qualcun altro:

```js prova
function esegui(funzione) {
  console.log('Prima')
  funzione()
  console.log('Dopo')
}

esegui(() => console.log('Eccomi'))
```

## Valori predefiniti

```js prova
function area(base, altezza = base) {
  return base * altezza
}

console.log(area(4), area(4, 10))
```
