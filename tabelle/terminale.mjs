export const intro = 'I comandi valgono in PowerShell, il terminale di Windows 11, e anche su macOS e Linux.'

const f = { fermo: true }

export const tabelle = [
  ['Il progetto', [
    ['Creare un progetto React', 'Con JavaScript. Per TypeScript scrivi `react-ts` alla fine.', `npm create vite@latest rubrica -- --template react`, { fermo: true, vedi: 'c01' }],
    ['Scaricare i pacchetti', 'Quelli elencati in `package.json`.', `npm install`, f],
    ['Aggiungere un pacchetto', 'Se serve solo mentre lavori, aggiungi `-D`.', `npm install react-router`, f],
    ['Togliere un pacchetto', '', `npm uninstall react-router`, f],
    ['Avviare il server di sviluppo', 'Si ferma con Ctrl + C.', `npm run dev`, f],
    ['Cercare errori nel codice', '', `npm run lint`, f],
    ['Creare la versione finale', 'Finisce nella cartella `dist`.', `npm run build`, f],
    ['Provare la versione finale', '', `npm run preview`, f],
    ['Pacchetti con una versione nuova', '', `npm outdated`, f],
    ['Ricominciare dai pacchetti', 'Quando `node_modules` dà errori strani.', `Remove-Item node_modules -Recurse
npm install`, { fermo: true, cerca: 'cancellare reinstallare' }],
  ]],
  ['Cartelle e file', [
    ['In che cartella sono?', '', `pwd`, f],
    ['Elenco dei file', '', `ls`, f],
    ['Entrare in una cartella', 'Con `..` torni indietro.', `cd rubrica
cd ..`, f],
    ['Creare una cartella', '', `mkdir pagine`, f],
    ['Aprire la cartella in Visual Studio Code', '', `code .`, f],
  ]],
  ['Salvare le versioni con Git', [
    ['Cominciare', 'Una volta sola, nella cartella del progetto.', `git init
git add .
git commit -m "Primo salvataggio"`, f],
    ['Salvare le modifiche', 'Con una frase che dice che cosa hai fatto.', `git add .
git commit -m "Aggiunge la ricerca"`, f],
    ['Che cosa è cambiato?', '', `git status
git diff`, f],
    ['Annullare le modifiche a un file', 'Torna all’ultima versione salvata. Quelle nuove si perdono.', `git restore src/App.jsx`, f],
    ['Provare un’idea a parte', 'Crea un ramo. Con `main` torni indietro.', `git switch -c prova
git switch main`, { fermo: true, cerca: 'branch ramo' }],
  ]],
  ['Dove metto questo file?', [
    ['Elemento usato da più pagine', '', `src/componenti/Nome/Nome.jsx`, { ling: 'testo', fermo: true }],
    ['Una pagina', 'Anche gli elementi che servono solo a lei.', `src/pagine/Nome/Nome.jsx`, { ling: 'testo', fermo: true }],
    ['Funzioni e dati senza JSX', '', `src/dati/nome.js`, { ling: 'testo', fermo: true }],
    ['Colori e regole per tutta l’app', '', `src/stili/base.css`, { ling: 'testo', fermo: true }],
    ['Codice che usa il database', 'Fuori da `src`: il browser non deve vederlo.', `server/archivio-sqlite.js`, { ling: 'testo', fermo: true }],
    ['File servito così com’è', 'Per esempio l’icona della scheda.', `public/favicon.svg`, { ling: 'testo', fermo: true }],
  ]],
]
