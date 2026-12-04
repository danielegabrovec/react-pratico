# Cicli

Un ciclo ripete del codice. `for…of` prende i valori di un elenco uno alla volta.

```js prova
for (const nome of ['Anna', 'Marco', 'Sara']) {
  if (nome === 'Marco') continue
  console.log(nome)
}
```

`continue` passa al valore successivo, `break` esce dal ciclo.

## Ciclo o `map`?

- Per ottenere un **elenco nuovo**, come le schede da mostrare, usa [`map`](#js-array).
- Per **fare qualcosa** con ogni valore, una cosa dopo l’altra, usa `for…of`.

La differenza si vede con [`await`](#js-asincrona): `for…of` aspetta la fine di un lavoro prima di cominciare il successivo.

```js prova
const aspetta = (ms) => new Promise((fatto) => setTimeout(fatto, ms))

for (const nome of ['Anna', 'Marco']) {
  await aspetta(50)
  console.log(`${nome} salvato`)
}
console.log('Fine')
```

## Contare

```js prova
for (let i = 1; i <= 3; i++) {
  console.log(`Passo ${i}`)
}
```
