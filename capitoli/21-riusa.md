# Riusa gli elementi in un altro progetto

Questa è la prova finale. Se gli elementi sono fatti bene, un’app nuova parte già con menu, bottoni e pagine. Qui accanto c’è un ricettario nato in pochi minuti.

## Quali elementi si possono portare via

La domanda da farsi è una sola: **questo elemento conosce la rubrica?**

| Si copiano e funzionano | Restano nella rubrica |
|---|---|
| `Avatar`, `Avviso`, `Bottone`, `Campo`, `CampoCerca`, `Finestra`, `Icona`, `Menu`, `Pagina`, `Scelta` | `SchedaContatto`, `ElencoContatti`, `ModuloContatto`, `Cornice` |

Quelli di sinistra ricevono tutto dalle props. Quelli di destra importano qualcosa da `dati`: se li copi, devi portarti dietro anche i contatti.

## Il ricettario in quattro passaggi

1. Crea il progetto come nel capitolo 1 e installa `react-router`.
2. Copia `src/stili/base.css` e le cartelle `Bottone`, `Icona`, `Menu` e `Pagina`.
3. Scrivi la vetrina con i soli elementi copiati:

```file src/componenti/index.js
```

4. Scrivi le pagine:

```file src/pagine/Ricette/Ricette.jsx
```

```file src/App.jsx
```

## Un altro aspetto, lo stesso codice

```file src/stili/tema-ricettario.css
```

Cinque righe cambiano colori e angoli di ogni elemento. Viene importato in `main.jsx` dopo `base.css`, e a parità di precedenza vince l’ultimo.

:::attenzione Quando copi un elemento, copia tutta la sua cartella
`Bottone` usa `Icona`: senza la cartella `Icona` non parte. Gli `import` all’inizio del file ti dicono che cosa manca.
:::

## E adesso

Hai usato gli strumenti che trovi in quasi tutti i progetti React. La parte [React a fondo](#c22) spiega come lavorano, con esempi da modificare. Intanto aggiungi alla rubrica qualcosa che serve a te: i compleanni, una foto, l’indirizzo con la mappa. Comincia sempre dalla stessa domanda: di chi è questo pezzo, di una pagina o di tutte?

:::esercizio Prova tu
Aggiungi al ricettario la ricerca delle ricette, senza scrivere una casella nuova.
???
Copia la cartella `CampoCerca` dalla rubrica, aggiungila a `componenti/index.js` e usala come nel capitolo 9:

```jsx
const [testo, setTesto] = useState('')

return <CampoCerca valore={testo} alCambio={setTesto} />
```

Dovrai cambiare la scritta «Cerca per nome o numero». È l’occasione per trasformarla in una prop, con un valore predefinito.
:::
