# Tema scuro e schermo piccolo

L’app funziona. Ora la rendiamo comoda la sera e sul telefono, usando elementi che abbiamo già.

## Due colori per ogni nome

```file src/stili/base.css righe=1-23
```

`light-dark(chiaro, scuro)` sceglie da solo il colore giusto. Siccome ogni componente usa le variabili, il tema scuro arriva ovunque senza toccare i loro fogli di stile. È il premio per la scelta fatta nel capitolo 4.

`--su-colore` è nuova: è il colore della scritta sopra un pulsante pieno. Nel tema scuro il blu è chiaro, e una scritta bianca non si leggerebbe.

## Fai scegliere all’utente

`App` ricorda la scelta e la scrive sull’elemento `<html>`, come `data-tema="scuro"`:

```file src/App.jsx righe=14-18
```

`useStatoSalvato` era nato per i contatti. Adesso conserva il tema: stesso hook, altro uso.

La pagina Impostazioni riceve il valore e la funzione per cambiarlo:

```file src/pagine/Impostazioni/Impostazioni.jsx
```

`Scelta` è un elemento nuovo e generico: riceve un titolo e delle opzioni. Potrà servire per qualsiasi altra preferenza.

## Il menu scende in basso

Sul telefono il pollice arriva meglio in fondo allo schermo. La regola `@media` si attiva solo quando la finestra è stretta:

```file src/componenti/Cornice/Cornice.module.css righe=23-40
```

Nessun file `.jsx` è cambiato per questo: la posizione è compito del CSS.

Per vedere la differenza premi **Allarga** sopra l’app, poi **Riduci**.

:::esercizio Prova tu
Aggiungi alle impostazioni la scelta della dimensione del testo: normale o grande.
???
In `App.jsx`, accanto al tema:

```jsx
const [misura, setMisura] = useStatoSalvato('rubrica-testo', '100%')

useEffect(() => {
  document.documentElement.style.fontSize = misura
}, [misura])
```

Passa `misura` e `setMisura` a Impostazioni e usa di nuovo `Scelta`, con le opzioni `{ valore: '100%', testo: 'Normale' }` e `{ valore: '120%', testo: 'Grande' }`.
:::
