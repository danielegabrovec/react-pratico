# Modifica ed elimina

Adesso raccogliamo i frutti. La pagina per modificare un contatto è quasi tutta fatta di elementi che abbiamo già.

## Lo stesso modulo, altri dati

```file src/pagine/Modifica/Modifica.jsx
```

Cambiano tre cose: i dati di partenza, la scritta sul pulsante e ciò che succede al salvataggio. Il modulo è lo stesso di prima, regole comprese. `key` serve a ripartire con dati nuovi quando si passa a un altro contatto: il perché è in [`key` azzera lo stato](#c26).

Nel provider arrivano `modifica` ed `elimina`:

```file src/dati/ContattiProvider.jsx righe=14-29
```

`cambiaPreferito` ora usa `modifica`: una cosa sola sa come si aggiorna un contatto.

## Chiedi prima di cancellare

Una cancellazione non si può annullare, quindi serve una conferma.

```file src/componenti/Finestra/Finestra.jsx
```

`<dialog>` è un tag del browser che sa già fare molto: blocca il resto della pagina e si chiude con <kbd>Esc</kbd>. Si apre però con un comando, `showModal()`, e non con un attributo. Qui servono due hook nuovi:

- **`useRef`** tiene un riferimento all’elemento vero della pagina, in `riferimento.current`.
- **`useEffect`** esegue del codice **dopo** che React ha aggiornato la pagina. L’elenco finale `[aperta]` contiene i valori che l’effetto usa. React lo ripete quando uno di questi cambia.

Usa `useEffect` quando devi parlare con qualcosa che sta fuori da React: un elemento del browser, la memoria del computer, un server. Per calcolare un valore non serve. Gli [effetti](#c29) hanno una pagina tutta loro.

## La finestra nella pagina

```file src/pagine/Dettaglio/Dettaglio.jsx righe=73-87
```

Il testo dei pulsanti dice che cosa accadrà: «Elimina contatto», non «OK».

Nota anche la costante `azioni`, più in alto nello stesso file. Contiene JSX e viene passata a `Pagina` come una prop qualsiasi. Anche un pezzo di pagina è un valore.

:::esercizio Prova tu
Nella finestra mostra anche il numero di telefono, così si vede bene chi si sta cancellando.
???
```jsx
<p>
  Il numero {contatto.telefono} sparisce dalla rubrica e non si può recuperare.
</p>
```
:::
