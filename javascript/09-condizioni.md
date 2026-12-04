# Condizioni

Il codice può scegliere che cosa fare.

```js prova
const contatti = 0

if (contatti === 0) {
  console.log('Rubrica vuota')
} else {
  console.log('Ci sono contatti')
}
```

Dentro il JSX un `if` non si può scrivere, perché tra le graffe serve un valore. Si usano due forme brevi.

## Questo o quello: `? :`

```js prova
const n = 1
console.log(n === 1 ? '1 contatto' : `${n} contatti`)
```

Si legge: se la condizione è vera prendi il primo valore, altrimenti il secondo. Si chiama **operatore ternario**.

## Questo oppure niente: `&&`

```jsx
{errore && <Avviso>{errore}</Avviso>}
```

Se `errore` è un testo vuoto non compare niente. Attenzione ai numeri: `0` viene mostrato.

```js prova
console.log('' && 'mostrato')
console.log(0 && 'mostrato')
console.log(0 > 0 && 'mostrato')
```

React non mostra `false` né un testo vuoto, ma mostra `0`. Per un numero scrivi `n > 0 && …`.

## Uguale si scrive con tre segni

```js prova
console.log(3 === '3')
console.log(3 === Number('3'))
```

`===` confronta anche il tipo. `==` prova a convertire e dà risultati sorprendenti: non usarlo.

Valgono come falso: `false`, `0`, `''`, `null`, `undefined` e `NaN`. Tutto il resto vale come vero, compresi un elenco e un oggetto vuoti.
