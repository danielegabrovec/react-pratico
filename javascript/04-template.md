# Testi con valori dentro

Tra gli accenti gravi `` ` `` puoi inserire valori con `${…}`.

```js prova
const nome = 'Anna'
const cognome = 'Bianchi'

console.log('Ciao ' + nome + ' ' + cognome)
console.log(`Ciao ${nome} ${cognome}`)
```

Dentro `${…}` va bene qualsiasi calcolo:

```js prova
const contatti = 8
console.log(`Hai ${contatti} contatti, ${contatti * 2} tra un anno`)
```

Questi testi possono andare a capo. Nella rubrica li usiamo per unire due classi CSS, `` `${stili.voce} ${stili.attiva}` ``, e per gli indirizzi, `` `/contatti/${id}` ``.

Su una tastiera italiana per Windows l’accento grave si scrive con <kbd>Alt</kbd> + <kbd>96</kbd> sul tastierino numerico.
