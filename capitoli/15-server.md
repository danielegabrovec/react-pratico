# Un server con SQLite

Da qui la rubrica ha due parti. Il **frontend** è l’app React nel browser. Il **backend** è un programma che gira sul computer, parla con il database e risponde alle richieste.

```testo disegno
browser  ──  GET /api/contatti  ──▶  server  ──  SELECT  ──▶  database
(React)  ◀──  elenco in JSON  ────  (Express)  ◀──  righe  ──  (SQLite)
```

**SQLite** conserva tutto in un file, `rubrica.db`, e Node.js lo sa già usare. Per ricevere le richieste installiamo Express:

```terminale
npm install express
```

## Il file che parla con il database

```file server/archivio-sqlite.js
```

Esporta quattro funzioni: leggi tutto, crea, aggiorna, elimina. I comandi scritti in maiuscolo sono SQL e li trovi spiegati nella [tabella SQL](#t-sql).

:::attenzione I punti interrogativi sono importanti
I valori non si attaccano mai al testo SQL. Al loro posto si mette `?` e si passano a parte. Così un nome come `D'Arco` non rompe il comando, e nessuno può far eseguire SQL scritto da lui dentro una casella del modulo.
:::

## Il server

```file server/server.js
```

Ogni blocco abbina un’azione a un indirizzo:

| Richiesta | Che cosa fa | Risposta |
|---|---|---|
| `GET /api/contatti` | legge tutti i contatti | 200 |
| `POST /api/contatti` | ne crea uno | 201 |
| `PUT /api/contatti/3` | aggiorna il numero 3 | 200, oppure 404 se non c’è |
| `DELETE /api/contatti/3` | lo elimina | 204, oppure 404 |

Guarda il secondo `import`: il server usa **lo stesso** `controllaContatto` del modulo. Il controllo nel browser aiuta chi scrive. Quello sul server protegge i dati, perché una richiesta può arrivare anche senza passare dal modulo.

Con `'localhost'` dentro `app.listen`, il server risponde solo a questo computer. È giusto così: la rubrica non ha ancora una password.

## Due terminali

In `package.json` c’è un comando nuovo:

```file package.json righe=6-12
```

Aprine uno per il server e uno per l’app:

```terminale
npm run server
```

```terminale
npm run dev
```

Vai su `http://localhost:3001/api/contatti`: vedi i contatti come testo JSON.

L’app sta sulla porta 5173 e il server sulla 3001. Perché possano parlarsi, Vite gira al server le richieste che cominciano con `/api`:

```file vite.config.js
```

L’app qui accanto è ancora quella di prima: la colleghiamo nel prossimo capitolo.

:::esercizio Prova tu
Aggiungi l’indirizzo `GET /api/conteggio`, che risponde con il numero dei contatti.
???
In `server.js`:

```js
app.get('/api/conteggio', async (richiesta, risposta) => {
  const contatti = await archivio.tutti()
  risposta.json({ totale: contatti.length })
})
```
:::
