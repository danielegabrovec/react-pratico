# Destrutturazione

Prende dei valori da un oggetto o da un elenco e dà loro un nome, in una riga.

```js prova
const contatto = { nome: 'Anna', telefono: '333 000 0101' }

const { nome, telefono } = contatto
console.log(nome, telefono)
```

Con le **graffe** i valori si prendono per nome. Con le **quadre** si prendono per posizione:

```js prova
const [primo, secondo] = ['Anna', 'Marco']
console.log(primo, secondo)
```

Per questo si scrive `const [pagina, setPagina] = useState('contatti')`: `useState` restituisce un elenco di due valori, e i nomi li scegli tu.

## Nei parametri di una funzione

```js prova
function Saluto({ nome, gruppo = 'Amici' }) {
  return `${nome} (${gruppo})`
}

console.log(Saluto({ nome: 'Anna' }))
console.log(Saluto({ nome: 'Marco', gruppo: 'Lavoro' }))
```

`gruppo = 'Amici'` è il valore da usare se non arriva niente. I componenti React ricevono le props proprio così.

## Cambiare nome e raccogliere il resto

```js prova
const { nome: chi, ...resto } = { nome: 'Anna', eta: 30, citta: 'Trieste' }
console.log(chi)
console.log(resto)
```
