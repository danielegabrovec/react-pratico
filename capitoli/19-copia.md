# Salva una copia dei contatti

I dati sono di chi usa l’app: deve poterli portare via. Aggiungiamo un file da scaricare e il modo per ricaricarlo.

```file src/dati/copia.js
```

## Scaricare

Un `Blob` è un file creato in memoria. Gli diamo un indirizzo provvisorio, creiamo un collegamento con `download` e lo premiamo dal codice. `null, 2` in `JSON.stringify` manda a capo il testo, così il file si legge anche a occhio.

## Ricaricare

`file.text()` legge il file scelto. Richiede tempo, quindi serve `await`.

Non ci fidiamo del contenuto: il file potrebbe essere vecchio o scritto da un altro programma. `{ ...contattoVuoto, ...contatto }` riempie le voci mancanti, e `filter` tiene solo i contatti che superano le regole del capitolo 12.

## La pagina

```file src/pagine/Impostazioni/Impostazioni.jsx righe=13-31
```

Il ciclo `for…of` aggiunge un contatto alla volta e aspetta ogni risposta. Così, se il server si ferma a metà, sappiamo quanti sono già arrivati. Con `map` partirebbero tutti insieme. La differenza è spiegata in [cicli](#js-cicli).

`try` e `catch` coprono il caso del file sbagliato: invece di bloccarsi, la pagina dice che cosa non va.

:::esercizio Prova tu
Se carichi due volte la stessa copia, i contatti si raddoppiano. Salta quelli che hanno un numero già presente nella rubrica.
???
Nella funzione `carica`, come prima riga dentro il ciclo:

```js
if (contatti.some((uno) => uno.telefono === contatto.telefono)) continue
```

`continue` passa subito al contatto successivo.
:::
