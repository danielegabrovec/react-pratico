# Crea il progetto

Un progetto React nasce da un comando. Lo strumento si chiama **Vite**: prepara le cartelle, avvia un server sul tuo computer e aggiorna la pagina ogni volta che salvi.

## Controlla Node.js

Apri il terminale (in Visual Studio Code: menu Terminale, Nuovo terminale) e scrivi:

```terminale
node --version
```

Deve rispondere `v24` o un numero più alto. Se il comando non esiste, installa Node.js da [nodejs.org](https://nodejs.org) e riapri il terminale.

## Crea, installa, avvia

Spostati nella cartella dove tieni i tuoi lavori, poi esegui:

```terminale
npm create vite@latest rubrica -- --template react
```

Il comando crea la cartella `rubrica`. Se ti chiede se installare e avviare subito, rispondi di no: lo facciamo noi, un passo alla volta.

```terminale
cd rubrica
```

```terminale
npm install
```

```terminale
npm run dev
```

`npm install` scarica React e gli altri pacchetti nella cartella `node_modules`. `npm run dev` avvia il server e mostra un indirizzo, di solito `http://localhost:5173`. Aprilo nel browser: vedi la stessa pagina che c’è qui accanto. Per fermare il server premi <kbd>Ctrl</kbd> + <kbd>C</kbd>.

## Che cosa c’è nella cartella

```testo disegno
rubrica
├── index.html          la pagina che il browser apre per prima
├── package.json        nome del progetto, comandi e pacchetti
├── vite.config.js      impostazioni di Vite
├── .oxlintrc.json      regole di «npm run lint», che cerca errori nel codice
├── public              file serviti così come sono
└── src                 il tuo codice: lavorerai quasi sempre qui
    ├── main.jsx        il punto di partenza
    ├── App.jsx         il primo componente
    ├── App.css
    ├── index.css
    └── assets          immagini
```

Apri la scheda **File** qui accanto e guardali uno per uno.

## Come parte l’app

La pagina HTML è quasi vuota. Contiene un `div` e carica `main.jsx`:

```file index.html righe=9-12
```

`main.jsx` prende quel `div` e ci mette dentro il componente `App`:

```file src/main.jsx
```

Quindi il percorso è sempre questo: `index.html` carica `main.jsx`, che mostra `App`, che mostra tutto il resto.

`StrictMode` non si vede nella pagina. Durante lo sviluppo esegue alcune funzioni due volte, per farti scoprire prima certi errori. Se un `console.log` compare doppio, il motivo è questo.

:::esercizio Prova tu
Apri `src/App.jsx` sul tuo computer, cambia il testo `Get started` e salva. Che cosa succede nel browser?
???
La pagina si aggiorna da sola, senza ricaricarsi. Se avevi premuto il contatore, il numero resta com’era: Vite sostituisce solo il componente che hai cambiato.
:::
