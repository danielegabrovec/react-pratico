# Copiare con i tre puntini

I tre puntini `...` versano il contenuto di un elenco o di un oggetto dentro un altro.

```js prova
const contatti = ['Anna', 'Marco']
const conSara = [...contatti, 'Sara']

console.log(conSara)
console.log(contatti)
```

L’elenco di partenza non è cambiato.

```js prova
const contatto = { nome: 'Anna', preferito: false }
const aggiornato = { ...contatto, preferito: true }

console.log(aggiornato)
console.log(contatto)
```

Se una voce compare due volte vince l’ultima. Per questo la modifica si scrive **dopo** i tre puntini.

## Perché React vuole una copia

React confronta il valore vecchio con quello nuovo. Se modifichi l’oggetto al suo interno, resta lo stesso oggetto e React pensa che non sia cambiato niente.

```js prova
const prima = { nome: 'Anna' }
const stesso = prima
stesso.nome = 'Giulia'
const copia = { ...prima, nome: 'Sara' }

console.log(prima === stesso)
console.log(prima === copia)
```

## Le quattro modifiche che farai sempre

| Vuoi | Scrivi |
|---|---|
| aggiungere | `[...contatti, nuovo]` |
| togliere | `contatti.filter((c) => c.id !== id)` |
| cambiare uno | `contatti.map((c) => (c.id === id ? { ...c, nome } : c))` |
| cambiare una voce | `{ ...contatto, nome }` |

Nei parametri i tre puntini fanno il contrario: **raccolgono** ciò che resta, come `...resto` nel bottone della rubrica.
