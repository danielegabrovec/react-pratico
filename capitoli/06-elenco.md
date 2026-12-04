# Dalla scheda all’elenco

Con otto contatti non scriviamo otto schede a mano. Mettiamo i dati in un file e lasciamo che JavaScript crei una scheda per ognuno.

## I dati hanno la loro cartella

```file src/dati/contatti-iniziali.js
```

Le parentesi quadre racchiudono un [elenco](#js-array) di oggetti. Ogni contatto ha un `id` diverso da tutti gli altri: ci servirà tra un attimo.

Questo file usa `export const`, senza `default`. Chi lo importa deve scrivere il nome esatto tra graffe. La differenza è spiegata in [moduli](#js-moduli).

## Da dati a schede con `map`

```file src/componenti/ElencoContatti/ElencoContatti.jsx
```

`map` scorre l’elenco e trasforma ogni contatto in un pezzo di pagina. La freccia `=>` è una [funzione](#js-frecce) scritta in breve: riceve un contatto, restituisce un `<li>`.

## A che cosa serve `key`

`key` dà un nome a ogni riga dell’elenco. Quando un contatto viene aggiunto, tolto o spostato, React riconosce gli altri e non li confonde. Usa sempre un valore che resta legato al contatto, come `id`. La posizione nell’elenco non va bene: cambia appena riordini.

Se dimentichi `key`, l’app funziona lo stesso ma nella console del browser compare un avviso. Più avanti vedrai [che cosa succede davvero](#c26) con una `key` sbagliata.

## Pensa anche all’elenco vuoto

All’inizio del componente c’è un `if` che restituisce una frase quando non c’è niente da mostrare. Il `return` ferma la funzione lì. È il modo più chiaro per gestire un caso speciale: lo togli di mezzo subito, e il resto del codice pensa solo al caso normale.

## Quello che resta in `App`

```file src/App.jsx
```

`App` si è accorciata. Non sa come è fatta una scheda né come si scorre un elenco: dice solo che cosa mostrare.

:::esercizio Prova tu
In `App.jsx` mostra soltanto i contatti del gruppo `Lavoro`. Ti serve `filter`, spiegato nella pagina sugli [elenchi](#js-array).
???
```jsx
const colleghi = contattiIniziali.filter(
  (contatto) => contatto.gruppo === 'Lavoro',
)
```

Poi passa il nuovo elenco: `<ElencoContatti contatti={colleghi} />`.
:::
