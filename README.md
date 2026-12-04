<p align="center"><img src="assets/icona.png" alt="" width="120"></p>
<h1 align="center">React Pratico</h1>
<p align="center">Costruisci una rubrica vera con React, dal primo comando al database.<br><strong>Un libro di Daniele Gabrovec</strong></p>

![Un capitolo del libro: a sinistra la spiegazione e il codice, a destra la rubrica che funziona](immagini/libro.png)

## Leggi il libro

1. Scarica **[manuale.html](https://github.com/danielegabrovec/react-pratico/releases/latest/download/manuale.html)**.
2. Aprilo con un doppio clic.

È un file solo. Funziona senza internet e senza installare niente, anche sul telefono.

Se vuoi anche i progetti finiti, scarica **[React-Pratico.zip](https://github.com/danielegabrovec/react-pratico/releases/latest/download/React-Pratico.zip)**.

## Che cosa impari

- Creare un progetto React con Vite e capire a che cosa serve ogni file.
- Costruire elementi da riusare, come menu, schede e moduli, ognuno nella sua cartella.
- Dare lo stile, dentro il JSX e con il CSS.
- Salvare i dati nel browser, poi in SQLite e in PostgreSQL.
- Usare bene stato, effetti, hook, TypeScript e prove automatiche.

Se conosci un po' di HTML e CSS parti avvantaggiato. JavaScript lo impari mentre lo usi.

## Come funziona

### L'app è accanto al testo

In ogni capitolo vedi la rubrica com'è a quel punto del lavoro. Puoi usarla, aprire i suoi file e cambiare il codice: l'app si aggiorna subito.

### Ogni parola del codice ha una spiegazione

Premi una parola sottolineata, per esempio `=>` o `await`, e la spiegazione si apre lì accanto.

![A destra del capitolo si è aperta la spiegazione delle funzioni freccia](immagini/spiegazione.png)

### Le tabelle si aprono sopra l'area di lavoro

Premi `T` e cerca con parole tue. Ci sono 683 esempi di JavaScript, TypeScript, JSX, TSX, SQL, SQLite, PostgreSQL, HTML e CSS, con un comando per copiarli o inserirli nel file aperto.

![Si cerca «conto alla rovescia» nelle tabelle e il codice viene inserito nel file aperto](immagini/tabelle.gif)

### Gli esempi si modificano nella pagina

I capitoli di «React a fondo» mostrano un'idea alla volta, con il risultato e i messaggi sotto il codice.

![Un esempio sugli effetti, con due pulsanti e i messaggi che producono](immagini/react-a-fondo.png)

### Chiaro o scuro, computer o telefono

<p><img src="immagini/tema-scuro.png" alt="Il libro con il tema scuro" width="68%"> <img src="immagini/telefono.png" alt="La tabella CSS sul telefono" width="21%"></p>

## Indice

<details>
<summary>I 43 capitoli</summary>

**Si parte**

1. Crea il progetto
2. Pulisci e scrivi la prima pagina

**Gli elementi riutilizzabili**

3. Il primo elemento nella sua cartella
4. Lo stile dentro il JSX
5. Elementi che ricevono dati
6. Dalla scheda all’elenco
7. Un menu riutilizzabile

**Una cartella per pagina**

8. Una cartella per ogni pagina
9. Cerca e dividi per lettera
10. Dati condivisi tra le pagine
11. La pagina di un contatto
12. Aggiungi un contatto
13. Modifica ed elimina

**Dati che restano**

14. Ricorda i dati nel browser
15. Un server con SQLite
16. Collega l’app al server
17. Passa a PostgreSQL

**Finire e riusare**

18. Tema scuro e schermo piccolo
19. Salva una copia dei contatti
20. Prepara la versione finale
21. Riusa gli elementi in un altro progetto

**React a fondo**

22. Come disegna React
23. Lo stato è una fotografia
24. Oggetti ed elenchi nello stato
25. Dove mettere lo stato
26. `key` azzera lo stato
27. useReducer
28. Contesto a fondo
29. Effetti: collegarsi e scollegarsi
30. Quando l’effetto non serve
31. Richieste che si superano
32. Ref, misure e portali
33. Componenti ben fatti
34. Hook personali
35. Moduli con le azioni
36. Se una parte si rompe
37. Attese: Suspense, lazy e use
38. Un’app veloce
39. Un’app per tutti
40. TypeScript con React
41. Prove automatiche
42. Trovare gli errori
43. Che cosa c’è intorno a React

</details>

<details>
<summary>Le 17 pagine su JavaScript</summary>

- Variabili
- Funzioni
- Funzioni freccia
- Testi con valori dentro
- Oggetti
- Destrutturazione
- Copiare con i tre puntini
- Elenchi
- Condizioni
- Valori assenti: `?.` e `??`
- Cicli
- Moduli: `import` ed `export`
- Programmazione asincrona
- Errori: `try`, `catch`, `throw`
- JSON e `localStorage`
- Eventi
- Da JSX a JavaScript

</details>

## Avvia la rubrica finita

Serve [Node.js](https://nodejs.org) 24 o successivo. Nella cartella `rubrica`:

```powershell
npm install
npm run build
npm start
```

Poi apri `http://localhost:3001`. I contatti vengono salvati in `rubrica.db`.

Per modificare il codice servono due terminali: `npm run server` in uno e `npm run dev` nell'altro.

## Che cosa c'è nelle cartelle

| Cartella o file | Contenuto |
|---|---|
| `manuale.html` | il libro |
| `rubrica` | il progetto finito, al capitolo 20 |
| `ricettario` | una seconda app che riusa gli stessi elementi, al capitolo 21 |
| `capitoli`, `javascript`, `tabelle`, `copertina.md` | i testi del libro |
| `progetto/passi` | i file nuovi o cambiati in ogni capitolo |
| `lettore` | l'aspetto e il funzionamento di `manuale.html` |
| `strumenti` | i programmi che costruiscono e controllano il libro |

<details>
<summary>Costruire e controllare il libro</summary>

Nella cartella `strumenti`, dopo `npm install`:

| Comando | Che cosa fa |
|---|---|
| `node costruisci.mjs` | rifà `manuale.html`. Crea `rubrica` e `ricettario` solo se mancano |
| `node verifica.mjs` | apre il libro in un browser e prova pagine, app, tabelle ed esempi. La prima volta serve `npx playwright install chromium` |
| `node prova-tipi.mjs` | controlla gli esempi TypeScript |
| `node prova-sql.mjs` | esegue i comandi SQL su SQLite e PostgreSQL e ne salva i risultati. Serve la variabile `DATABASE_URL` |
| `node immagini.mjs` | rifà le immagini di questa pagina. Serve `ffmpeg` |

</details>

## Hai trovato un errore?

[Apri una segnalazione](https://github.com/danielegabrovec/react-pratico/issues) e indica il capitolo.

## Diritti

© 2026 Daniele Gabrovec. **Tutti i diritti riservati.**

Puoi leggere il libro, scaricarne una copia e provare gli esempi per studio personale. Per ripubblicarlo, tradurlo, venderlo o usarlo in un corso a pagamento serve un permesso scritto: leggi la [licenza](LICENSE).

React e gli altri [componenti inclusi](LICENZE-TERZE-PARTI.md) appartengono ai rispettivi autori. Il libro è indipendente e non è collegato a Meta.
