# Funzioni freccia

La freccia `=>` è un modo breve per scrivere una [funzione](#js-funzioni). A sinistra ci sono i parametri, a destra ciò che restituisce.

```js prova
function doppio(n) {
  return n * 2
}

const doppioBreve = (n) => n * 2

console.log(doppio(5), doppioBreve(5))
```

Le due funzioni fanno la stessa cosa.

## Le quattro forme

| Forma | Esempio |
|---|---|
| Un parametro | `(contatto) => contatto.nome` |
| Nessun parametro | `() => setAperta(true)` |
| Più righe | `(n) => { const d = n * 2; return d }` |
| Restituisce un oggetto | `(nome) => ({ nome })` |

Nelle ultime due sta l’errore più comune. Con le graffe devi scrivere `return`. Se vuoi restituire un oggetto, avvolgilo tra parentesi tonde: altrimenti le graffe vengono lette come un blocco di codice.

```js prova
const sbagliata = (nome) => { nome }
const giusta = (nome) => ({ nome })

console.log(sbagliata('Anna'))
console.log(giusta('Anna'))
```

## Perché in React sono ovunque

Servono per consegnare del codice da eseguire **dopo**. `onClick={() => elimina(3)}` consegna una funzione che partirà al clic. `onClick={elimina(3)}` la esegue subito.
