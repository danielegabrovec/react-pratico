# Una cartella per ogni pagina

Con `useState` il menu cambia contenuto, ma l’indirizzo nel browser resta lo stesso: non puoi salvare una pagina tra i preferiti né tornare indietro. Serve un pacchetto che colleghi gli indirizzi alle pagine: **React Router**.

```terminale
npm install react-router
```

## La nuova struttura

```testo disegno
src
├── App.jsx                  quale pagina per quale indirizzo
├── componenti               elementi usati da più pagine
│   ├── Cornice
│   ├── Menu
│   ├── Pagina
│   └── …
├── dati
└── pagine                   una cartella per ogni pagina
    ├── Contatti
    ├── Impostazioni
    ├── NonTrovata
    └── Preferiti
```

Come scegli dove mettere un file nuovo? Se serve a una sola pagina, va nella cartella di quella pagina. Se serve a più pagine, va in `componenti`.

## Accendi il router

In `main.jsx` l’app viene avvolta da `BrowserRouter`, che tiene d’occhio l’indirizzo:

```file src/main.jsx
```

## Collega indirizzi e pagine

```file src/App.jsx
```

Ogni `Route` abbina un indirizzo a una pagina. L’asterisco raccoglie tutti gli indirizzi che non esistono.

La `Route` esterna non ha indirizzo: contiene `Cornice`, cioè ciò che resta fermo mentre le pagine cambiano.

## La cornice

```file src/componenti/Cornice/Cornice.jsx
```

`Outlet` è il posto in cui compare la pagina del momento. Il menu sta fuori, quindi resta al suo posto a ogni passaggio.

## Il menu cambia poco

```file src/componenti/Menu/Menu.jsx
```

`NavLink` è un collegamento che sa se porta alla pagina aperta. La sua `className` può essere una funzione: React Router le passa `isActive` e noi scegliamo le classi. Le props `attiva` e `alScegliere` non servono più.

## Una pagina è corta

```file src/pagine/Preferiti/Preferiti.jsx
```

Guarda il percorso: `'../../componenti'`. Il file sta in `src/pagine/Preferiti`, quindi `../../` sale di due cartelle e arriva a `src`.

`Pagina` è un altro elemento riutilizzabile: mette il titolo, lascia spazio per i pulsanti e mostra `children`. Così tutte le pagine hanno la stessa forma senza copiare niente.

:::nota Prova gli indirizzi
Nell’app qui accanto scrivi `/preferiti` nella casella dell’indirizzo e premi Invio. Poi scrivi `/pippo`.
:::

:::esercizio Prova tu
Crea la pagina `Lavoro` all’indirizzo `/lavoro` e aggiungila al menu.
???
Tre passaggi: crea `src/pagine/Lavoro/Lavoro.jsx` copiando `Preferiti` e cambiando il filtro in `contatto.gruppo === 'Lavoro'`. In `App.jsx` importala e aggiungi `<Route path="/lavoro" element={<Lavoro />} />`. In `Cornice.jsx` aggiungi la voce al menu.
:::
