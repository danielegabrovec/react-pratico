# Prepara la versione finale

`npm run dev` è fatto per lavorare. Chi usa l’app ha bisogno di file piccoli e pronti.

```terminale
npm run lint
```

```terminale
npm run build
```

Il primo comando cerca errori nel codice. Il secondo crea la cartella `dist`: un file HTML, uno CSS e uno JavaScript, senza spazi e senza commenti. I tuoi file `.jsx` non ci sono più, perché il browser non li sa leggere.

## L’icona nella scheda del browser

Accanto al titolo c’è ancora il fulmine di Vite. Sostituisci il file nella cartella `public`:

```file public/favicon.svg
```

È un disegno scritto con i tag, come le icone del componente `Icona`. I file di `public` finiscono in `dist` così come sono.

## Un server per tutto

Facciamo consegnare le pagine allo stesso programma che gestisce i dati:

```file server/server.js righe=59-63
```

Il secondo blocco serve per gli indirizzi come `/contatti/3`. Non esiste un file con quel nome: il server manda sempre `index.html` e React Router mostra la pagina giusta.

```terminale
npm start
```

Apri `http://localhost:3001`: la rubrica intera, con un solo comando.

## Se vuoi metterla su internet

La rubrica contiene dati personali e per ora chiunque la raggiunga può leggerli. Prima di pubblicarla servono almeno:

1. un **accesso con password**, controllato dal server per ogni richiesta;
2. una connessione **HTTPS**, che di solito offre il servizio che ospita l’app;
3. **PostgreSQL** al posto di SQLite, perché molti servizi cancellano i file a ogni aggiornamento;
4. la password del database nelle impostazioni del servizio, mai nel codice;
5. un server raggiungibile da fuori: in `server/server.js` togli `'localhost'` da `app.listen`, che adesso risponde solo al tuo computer.

Per usarla sul tuo computer, invece, è pronta così.

## La mappa del progetto

```testo disegno
rubrica
├── server
│   ├── server.js                riceve le richieste
│   ├── archivio-sqlite.js       parla con SQLite
│   └── archivio-postgres.js     parla con PostgreSQL
└── src
    ├── main.jsx                 accende l’app
    ├── App.jsx                  abbina indirizzi e pagine
    ├── stili                    colori e regole comuni
    ├── dati                     contatti, regole e richieste
    ├── componenti               elementi riutilizzabili
    └── pagine                   una cartella per pagina
```

Trovi il progetto completo nella cartella `rubrica` accanto a questo libro.

:::esercizio Prova tu
Apri la cartella `dist/assets` dopo `npm run build` e cerca il nome «Rubrica» nel file JavaScript. Lo trovi? E trovi `SchedaContatto`?
???
La scritta «Rubrica» c’è, perché deve comparire sullo schermo. Il nome `SchedaContatto` invece è diventato una sigla di una o due lettere: al browser non serve, e il file è più leggero.
:::
