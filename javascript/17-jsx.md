# Da JSX a JavaScript

Il browser non conosce il JSX. Prima di mandargli il codice, Vite lo trasforma in normali chiamate di funzione.

Questo JSX:

```jsx
const titolo = <h1 className="grande">Ciao</h1>
```

diventa più o meno questo:

```js
import { jsx } from 'react/jsx-runtime'

const titolo = jsx('h1', { className: 'grande', children: 'Ciao' })
```

Gli attributi diventano le voci di un oggetto. Ciò che sta tra apertura e chiusura diventa `children`.

Con un componente, al posto del testo c’è la funzione:

```js
jsx(SchedaContatto, { contatto: anna })
```

Ecco perché i componenti vogliono la maiuscola: `<menu>` diventa il testo `'menu'`, `<Menu>` diventa la funzione `Menu`.

## Che cosa ne viene fuori

La funzione `jsx` non disegna niente. Restituisce un oggetto che descrive la pagina. React confronta la descrizione nuova con quella precedente e cambia solo le parti diverse. È il motivo per cui di solito puoi ridisegnare tutto a ogni lettera scritta senza accorgertene.

## Guardalo con il tuo codice

Ogni file `.jsx` del libro ha il pulsante **Vedi il JavaScript**. I nomi `_jsx` e `_jsxs` sono le stesse funzioni: la seconda si usa quando gli elementi dentro sono più di uno.
