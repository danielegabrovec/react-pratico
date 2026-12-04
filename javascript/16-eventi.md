# Eventi

Un clic, una lettera scritta, un modulo inviato: il browser avvisa il codice con un **evento**. In React lo ascolti con un attributo che comincia con `on`.

```jsx
<button onClick={() => setAperta(true)}>Apri</button>
<input onChange={(evento) => setTesto(evento.target.value)} />
<form onSubmit={invia}>…</form>
```

## Consegna la funzione, non chiamarla

| Scrivi | Che cosa succede |
|---|---|
| `onClick={salva}` | `salva` parte al clic |
| `onClick={() => elimina(id)}` | al clic parte `elimina` con quell’`id` |
| `onClick={elimina(id)}` | parte **subito**, mentre la pagina viene disegnata |

La terza riga è quasi sempre un errore.

## L’oggetto evento

La funzione riceve un oggetto che racconta che cosa è successo:

- `evento.target` è l’elemento coinvolto; `evento.target.value` è il testo scritto;
- `evento.key` è il tasto premuto;
- `evento.preventDefault()` ferma ciò che il browser farebbe da solo, come ricaricare la pagina quando invii un modulo.

## Lo stato nuovo arriva dopo

```jsx
setNumero(numero + 1)
console.log(numero)
```

`console.log` stampa ancora il valore vecchio. `setNumero` chiede a React di ridisegnare, e il valore nuovo si vede nel disegno successivo. Se ti serve il valore più recente, passa una funzione: `setNumero((n) => n + 1)`.
