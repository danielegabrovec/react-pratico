# Cerca e dividi per lettera

La rubrica di carta ha le linguette con le lettere. Le aggiungiamo, insieme a una casella di ricerca che filtra mentre scrivi.

## La casella di ricerca

```file src/componenti/CampoCerca/CampoCerca.jsx
```

Il testo scritto non vive nella casella ma nello stato della pagina. Il giro è questo:

1. scrivi una lettera e parte `onChange`;
2. `alCambio` consegna il testo nuovo alla pagina;
3. la pagina aggiorna lo stato e React ridisegna;
4. la casella mostra `valore`, che adesso contiene la lettera nuova.

Si chiama **campo controllato**. Il vantaggio è che la pagina conosce sempre il testo e può usarlo subito.

## La pagina

```file src/pagine/Contatti/Contatti.jsx
```

`trovati` non è uno stato: si calcola a ogni disegno partendo da `testo`. È una buona abitudine. Metti nello stato solo ciò che non puoi ricavare da altro, così due valori non possono mai contraddirsi.

Questa pagina ha anche un suo foglio di stile, `Contatti.module.css`, perché il conteggio serve solo qui.

## Le funzioni che lavorano sui dati

```file src/dati/strumenti.js
```

Questo file non contiene JSX e non sa niente di React. Sono funzioni normali: ricevono un elenco e ne restituiscono un altro. Proprio per questo sono facili da provare e da riusare.

- `filtraContatti` unisce nome, cognome e numero in un solo testo e controlla se contiene le lettere cercate.
- `toSorted` restituisce una copia ordinata e lascia intatto l’elenco originale.
- `localeCompare` ordina come in italiano, lettere accentate comprese.
- `Object.groupBy` crea un oggetto con una voce per ogni lettera.

## L’elenco con le linguette

```file src/componenti/ElencoContatti/ElencoContatti.jsx
```

Qui c’è un `map` dentro l’altro: il primo crea le lettere, il secondo i contatti di quella lettera. In `([lettera, persone])` le quadre prendono i due valori di ogni coppia: è ancora la [destrutturazione](#js-destrutturazione).

:::esercizio Prova tu
Fai in modo che la ricerca trovi i contatti anche scrivendo il nome del gruppo.
???
In `filtraContatti` aggiungi il gruppo al testo in cui cercare:

```js
const dove = `${contatto.nome} ${contatto.cognome} ${contatto.telefono} ${contatto.gruppo}`
```
:::
