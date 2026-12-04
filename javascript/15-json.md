# JSON e `localStorage`

JSON è un modo di scrivere i dati come testo. Serve per salvarli in un file o spedirli a un server.

```js prova
const contatto = { nome: 'Anna', preferito: true }

const testo = JSON.stringify(contatto)
console.log(testo)

const dati = JSON.parse(testo)
console.log(dati.nome)
```

Somiglia a un oggetto JavaScript, con regole più strette: i nomi stanno tra virgolette doppie, niente virgola finale, niente funzioni. Le date diventano testo.

## Il cassetto del browser

`localStorage` conserva testi anche dopo la chiusura del browser.

```js
localStorage.setItem('tema', JSON.stringify('scuro'))
const tema = JSON.parse(localStorage.getItem('tema'))
localStorage.removeItem('tema')
```

Se la voce non esiste, `getItem` restituisce `null`. Per vedere che cosa c’è dentro, apri gli strumenti del browser con <kbd>F12</kbd> e cerca la scheda Applicazione.
