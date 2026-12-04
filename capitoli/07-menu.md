# Un menu riutilizzabile

Il menu è l’elemento che si copia più spesso da un progetto all’altro. Lo costruiamo in modo che non sappia niente della rubrica: riceve le voci da fuori e avvisa quando ne scegli una.

## Le voci sono dati

```file src/App.jsx
```

L’elenco `voci` dice che cosa mostrare. Per aggiungere una voce aggiungi una riga, senza toccare il menu.

## Il componente

```file src/componenti/Menu/Menu.jsx
```

Riceve tre props:

- `voci`: che cosa mostrare;
- `attiva`: quale voce è scelta adesso;
- `alScegliere`: la funzione da chiamare quando si preme una voce.

Nota `onClick={() => alScegliere(voce.verso)}`. La freccia crea una funzione che partirà **al clic**. Se scrivessi `onClick={alScegliere(voce.verso)}`, la funzione partirebbe subito, mentre il menu viene disegnato. È uno degli errori più comuni: lo trovi anche in [eventi](#js-eventi).

## `useState`: la memoria del componente

In `App` c’è una riga nuova:

```jsx
const [pagina, setPagina] = useState('contatti')
```

`useState` conserva un valore tra un disegno e l’altro. Restituisce due cose: il valore di adesso (`pagina`) e la funzione per cambiarlo (`setPagina`). Quando chiami `setPagina('preferiti')`, React esegue di nuovo `App` e aggiorna solo ciò che è diverso.

Una variabile normale non basterebbe: React non saprebbe che è cambiata e la pagina resterebbe ferma. Come ragiona `useState` è in [lo stato è una fotografia](#c23).

## Una vetrina per gli elementi

Gli elementi sono diventati sei e ogni `import` ha un percorso lungo. Il file `index.js` li raccoglie tutti:

```file src/componenti/index.js
```

Ora basta il nome della cartella, perché Vite cerca da solo `index.js`:

```jsx
import { ElencoContatti, Menu } from './componenti'
```

:::attenzione Dentro `componenti` usa il percorso diretto
Le pagine importano dalla vetrina. I componenti invece si importano tra loro con il percorso completo, come fa `Menu` con `'../Icona/Icona.jsx'`. Se anche loro usassero la vetrina, due file finirebbero per aspettarsi a vicenda.
:::

:::esercizio Prova tu
Aggiungi al menu la voce `Lavoro`, con icona `busta`, che mostra solo i colleghi.
???
Aggiungi a `voci` la riga `{ testo: 'Lavoro', icona: 'busta', verso: 'lavoro' }`. Poi, dentro `main`:

```jsx
{pagina === 'lavoro' && (
  <ElencoContatti
    contatti={contattiIniziali.filter((contatto) => contatto.gruppo === 'Lavoro')}
  />
)}
```
:::
