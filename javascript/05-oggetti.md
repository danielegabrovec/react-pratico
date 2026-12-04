# Oggetti

Un oggetto raccoglie più valori, ognuno con un nome.

```js prova
const contatto = {
  nome: 'Anna',
  telefono: '333 000 0101',
  preferito: true,
}

console.log(contatto.nome)
console.log(contatto['telefono'])
```

Usa il punto quando conosci il nome della voce. Usa le quadre quando il nome sta in una variabile:

```js prova
const contatto = { nome: 'Anna', telefono: '333 000 0101' }
const campo = 'telefono'

console.log(contatto[campo])
```

È quello che fa `stili[variante]` nel bottone della rubrica.

## Scrittura breve

Se la variabile ha lo stesso nome della voce, la scrivi una volta sola:

```js prova
const nome = 'Anna'
const campo = 'gruppo'

console.log({ nome, [campo]: 'Amici' })
```

Le quadre a sinistra dei due punti usano il **contenuto** di `campo` come nome della voce.

## Scorrere un oggetto

```js prova
const errori = { nome: 'Scrivi il nome.', email: 'Manca la @.' }

console.log(Object.keys(errori))
console.log(Object.entries(errori))
```
