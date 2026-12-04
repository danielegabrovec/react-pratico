# Elementi che ricevono dati

Finora la scheda mostra sempre Anna. Un elemento diventa riutilizzabile quando riceve da fuori ciò che cambia. I valori che riceve si chiamano **props**.

## Passa i dati come attributi

```file src/App.jsx righe=1-12
```

`contatto={anna}` consegna l’oggetto `anna` alla scheda. La scheda lo riceve tra le parentesi:

```file src/componenti/SchedaContatto/SchedaContatto.jsx
```

React mette tutte le props in un solo oggetto. Le graffe in `({ contatto })` ne prendono una per nome: è la [destrutturazione](#js-destrutturazione). Le props si leggono e basta: un componente non cambia quelle che riceve.

## Un elemento piccolo: `Avatar`

Il cerchio con le iniziali servirà in più punti, quindi prende una cartella sua.

```file src/componenti/Avatar/Avatar.jsx
```

- `misura = 46` è un valore predefinito: vale se chi usa l’avatar non dice niente.
- `tinta` trasforma la lunghezza del nome in un colore. La stessa persona ha sempre lo stesso.
- `?? ''` evita che compaia `undefined` quando il cognome è vuoto. Il perché è in [valori assenti](#js-assenti).

## Un elemento che contiene altro: `Bottone`

```file src/componenti/Bottone/Bottone.jsx
```

Qui ci sono tre idee che ritroverai in ogni elemento riutilizzabile.

1. **`children`** è ciò che scrivi tra apertura e chiusura. In `<Bottone>Cerca</Bottone>` vale `Cerca`.
2. **`stili[variante]`** sceglie la classe in base al testo ricevuto: con `variante="leggero"` diventa `stili.leggero`.
3. **`...resto`** raccoglie tutte le altre props e le passa al `button` vero. Così `onClick` e `disabled` funzionano senza doverli elencare.

`{icona && <Icona nome={icona} />}` mostra l’icona solo se c’è. Il segno `&&` è spiegato in [condizioni](#js-condizioni).

Le icone stanno tutte in un unico componente, `Icona`. Aprilo nella scheda File: è un oggetto di disegni SVG, scelti per nome.

:::esercizio Prova tu
Aggiungi in `App.jsx` un terzo bottone, con variante `pericolo` e icona `cestino`.
???
```jsx
<Bottone icona="cestino" variante="pericolo">
  Elimina
</Bottone>
```

Non hai scritto nemmeno una riga di CSS: lo stile era già pronto nella cartella del bottone.
:::
