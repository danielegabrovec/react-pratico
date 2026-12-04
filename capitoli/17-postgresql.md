# Passa a PostgreSQL

SQLite è un file: perfetto per un’app usata da una persona sola. **PostgreSQL** è un programma che gestisce database e accetta molte persone insieme. È la scelta comune per un’app pubblicata su internet.

Il bello è che la rubrica quasi non se ne accorge: cambia solo il file dell’archivio.

## Prepara il database

Installa PostgreSQL da [postgresql.org](https://www.postgresql.org/download/) e crea un database vuoto:

```terminale
createdb -U postgres rubrica
```

Se il terminale non trova `createdb`, apri pgAdmin, che si installa insieme a PostgreSQL, e crea lì il database `rubrica`. Poi aggiungi il pacchetto che lo collega a Node.js:

```terminale
npm install pg
```

## Lo stesso archivio, scritto per PostgreSQL

```file server/archivio-postgres.js
```

Le funzioni hanno gli stessi nomi e restituiscono gli stessi dati. Le differenze sono poche:

| | SQLite | PostgreSQL |
|---|---|---|
| Dove sta | un file | un programma sempre acceso |
| Posto dei valori | `?` | `$1`, `$2`, `$3` |
| Vero o falso | `1` e `0` | `BOOLEAN` |
| Numero automatico | `INTEGER PRIMARY KEY` | `GENERATED ALWAYS AS IDENTITY` |
| Risposta | immediata | arriva dopo, serve `await` |

Il confronto completo è nella [tabella SQL](#t-sql).

## Scegli quale usare

```file server/server.js righe=1-9
```

Se esiste `DATABASE_URL` si usa PostgreSQL, altrimenti SQLite. L’indirizzo del database contiene una password, quindi non va scritto nel codice. Copia `.env.esempio`, chiama la copia `.env` e mettici la tua:

```file .env.esempio
```

Il file `.env` è elencato in `.gitignore`: non finirà su GitHub insieme al resto.

Riavvia il server e aggiungi un contatto. La tabella nasce da sola, con gli otto contatti iniziali.

:::esercizio Prova tu
Con pgAdmin, o con `psql`, conta i contatti per gruppo.
???
```sql
SELECT gruppo, COUNT(*) AS quanti
FROM contatti
GROUP BY gruppo
ORDER BY quanti DESC;
```
:::
