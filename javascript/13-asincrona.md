# Programmazione asincrona

Alcune operazioni richiedono tempo: chiedere dati a un server, leggere un file. JavaScript non resta fermo ad aspettare. Fa partire l’operazione, prosegue e riprende quando arriva il risultato.

```js prova
console.log('1. Metto l’acqua sul fuoco')
setTimeout(() => console.log('3. L’acqua bolle'), 100)
console.log('2. Intanto apparecchio')
```

## Promesse

Un’operazione che finirà più tardi restituisce una **promessa** (`Promise`). Non contiene ancora il dato.

```js prova
const aspetta = (ms, valore) =>
  new Promise((fatto) => setTimeout(() => fatto(valore), ms))

const promessa = aspetta(50, 'Anna')
console.log(promessa)
console.log(await promessa)
```

`await` sospende la funzione finché la promessa non consegna il valore. Il resto dell’app continua a rispondere: la pagina non si blocca.

## `async` e `await`

`await` si può usare solo dentro una funzione `async` o nella parte esterna di un modulo.

```js prova
const aspetta = (ms, valore) =>
  new Promise((fatto) => setTimeout(() => fatto(valore), ms))

async function leggiNome() {
  const nome = await aspetta(50, 'Anna')
  return nome.toUpperCase()
}

console.log(await leggiNome())
```

Una funzione `async` restituisce **sempre** una promessa. Chi la chiama deve usare `await` a sua volta. Dimenticarlo è l’errore più comune: ti ritrovi `[object Promise]` al posto del dato.

## Quando qualcosa va storto

Una promessa può fallire. `await` trasforma il fallimento in un errore, che si raccoglie con [`try` e `catch`](#js-errori):

```js prova
async function caricaContatti() {
  throw new Error('Il server non risponde')
}

try {
  await caricaContatti()
} catch (problema) {
  console.log('Non riuscito:', problema.message)
}
```

## Uno dopo l’altro o insieme

```js prova
const aspetta = (ms, valore) =>
  new Promise((fatto) => setTimeout(() => fatto(valore), ms))

const [contatti, gruppi] = await Promise.all([
  aspetta(60, 8),
  aspetta(40, 3),
])
console.log(contatti, gruppi)
```

`Promise.all` fa partire tutto subito e aspetta che abbiano finito tutti. Usalo quando le operazioni non dipendono una dall’altra.

## Il modo con `.then`

```js prova
const promessa = Promise.resolve('Anna')

promessa.then((nome) => console.log(nome))
```

Fa la stessa cosa con una funzione da chiamare all’arrivo del dato. Lo incontri in molti esempi. Con `await` il codice si legge dall’alto in basso.
