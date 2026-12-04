export const intro = 'Ciò che vale solo per SQLite, il database in un file. Tutto il resto sta nella tabella SQL.'

export const tabelle = [
  ['Usarlo da Node', [
    ['Aprire il database', 'Node lo ha già: non si installa niente.', `import { DatabaseSync } from 'node:sqlite'

const db = new DatabaseSync('rubrica.db')
db.exec('PRAGMA journal_mode = WAL')`, { ling: 'js', fermo: true, vedi: 'c15' }],
    ['Leggere tutte le righe', 'Un elenco di oggetti.', `const contatti = db.prepare('SELECT * FROM contatti ORDER BY nome').all()`, { ling: 'js', fermo: true }],
    ['Leggere una riga', 'I valori non si incollano nel testo: al loro posto va `?`.', `const contatto = db.prepare('SELECT * FROM contatti WHERE id = ?').get(id)`, { ling: 'js', fermo: true, cerca: 'injection sicurezza parametri' }],
    ['Scrivere', 'Con i nomi al posto dei punti interrogativi.', `const inserisci = db.prepare(
  'INSERT INTO contatti (nome, telefono) VALUES (:nome, :telefono) RETURNING *',
)
const nuovo = inserisci.get({ nome: 'Anna', telefono: '333 000 0101' })`, { ling: 'js', fermo: true }],
    ['Tutto o niente', 'Se un comando fallisce, nessuno resta.', `db.exec('BEGIN')
try {
  for (const c of contatti) inserisci.run(c)
  db.exec('COMMIT')
} catch (e) {
  db.exec('ROLLBACK')
  throw e
}`, { ling: 'js', fermo: true, cerca: 'transazione' }],
  ]],
  ['Tabelle e tipi', [
    ['Numero automatico', 'Ogni riga riceve da sola un `id` nuovo.', `CREATE TABLE note (
  id INTEGER PRIMARY KEY,
  testo TEXT NOT NULL
);
INSERT INTO note (testo) VALUES ('ciao') RETURNING id;`, { cerca: 'autoincrement' }],
    ['STRICT', 'Senza questa parola SQLite accetta un testo in una colonna di numeri.', `CREATE TABLE prezzi (euro INTEGER) STRICT;
INSERT INTO prezzi VALUES ('gratis');`, { cerca: 'tipi errore' }],
    ['I cinque tipi', '`INTEGER`, `REAL`, `TEXT`, `BLOB` e `NULL`. Non ci sono date né vero e falso.', `SELECT typeof(1) AS a, typeof(1.5) AS b,
  typeof('x') AS c, typeof(NULL) AS d;`],
    ['Vero e falso', 'Si conservano come 1 e 0.', `SELECT nome FROM contatti
WHERE preferito = 1 ORDER BY nome;`, { cerca: 'boolean' }],
    ['Colonna calcolata', 'Si aggiorna da sola.', `CREATE TABLE righe (
  prezzo REAL, quanti INTEGER,
  totale REAL GENERATED ALWAYS AS (prezzo * quanti)
);
INSERT INTO righe (prezzo, quanti) VALUES (2.5, 4);
SELECT totale FROM righe;`, { cerca: 'generated' }],
    ['Cambiare una regola', '`ALTER TABLE` non può: si crea una tabella nuova e si copiano i dati.', `CREATE TABLE gruppi_nuova (
  id INTEGER PRIMARY KEY,
  nome TEXT NOT NULL UNIQUE
);
INSERT INTO gruppi_nuova SELECT id, nome FROM gruppi;
DROP TABLE gruppi;
ALTER TABLE gruppi_nuova RENAME TO gruppi;
SELECT COUNT(*) AS gruppi FROM gruppi;`, { cerca: 'migrazione vincolo' }],
  ]],
  ['Date', [
    ['Oggi e adesso', 'Le date sono testi, nell’ora di Londra.', `SELECT length(date('now')) AS lunga,
  datetime('2027-05-12 10:30') AS ora;`, { cerca: 'now utc' }],
    ['Data all’italiana', 'Giorno, mese e anno.', `SELECT strftime('%d/%m/%Y', '2027-05-12') AS giorno;`],
    ['Aggiungere giorni', 'Anche mesi e anni.', `SELECT date('2027-05-28', '+7 days') AS dopo,
  date('2027-05-28', 'start of month') AS inizio;`],
    ['Giorni tra due date', 'La differenza.', `SELECT CAST(julianday('2027-05-12')
  - julianday('2027-05-01') AS INTEGER) AS giorni;`],
    ['Raggruppare per mese', 'Prende i primi sette caratteri.', `SELECT strftime('%Y-%m', giorno) AS mese, SUM(minuti) AS minuti
FROM chiamate GROUP BY mese ORDER BY mese;`],
  ]],
  ['Cercare nei testi', [
    ['Ignorare le maiuscole', '`LIKE` lo fa già per le lettere senza accento.', `SELECT nome FROM contatti
WHERE nome LIKE 'ANNA';`],
    ['COLLATE NOCASE', 'Per confronti e ordine senza badare alle maiuscole.', `SELECT nome FROM contatti
WHERE nome = 'anna' COLLATE NOCASE;`],
    ['GLOB', 'Come `LIKE`, ma distingue le maiuscole e usa `*`.', `SELECT nome FROM contatti
WHERE nome GLOB 'A*' ORDER BY nome;`],
    ['Ricerca per parole', 'Una tabella speciale, velocissima anche con tanti testi.', `CREATE VIRTUAL TABLE appunti USING fts5(testo);
INSERT INTO appunti VALUES ('comprare il pane'), ('chiamare Anna');
SELECT testo FROM appunti WHERE appunti MATCH 'anna';`, { cerca: 'fts5 full text' }],
    ['Unire i valori di un gruppo', 'Più righe in un testo solo.', `SELECT group_concat(nome, ', ' ORDER BY nome) AS nomi
FROM contatti WHERE gruppo = 'Lavoro';`, { cerca: 'group_concat' }],
  ]],
  ['JSON', [
    ['Leggere una voce', 'La freccia doppia restituisce il valore.', `SELECT '{"nome":"Anna"}' ->> 'nome' AS nome;`],
    ['Da elenco a righe', 'Ogni valore diventa una riga.', `SELECT value AS gruppo
FROM json_each('["Amici","Lavoro"]');`, { cerca: 'json_each' }],
    ['Da righe a JSON', 'Un elenco di oggetti, pronto per un server.', `SELECT json_group_array(json_object('id', id, 'nome', nome)) AS dati
FROM gruppi;`],
    ['Cambiare una voce', 'Restituisce un JSON nuovo.', `SELECT json_set('{"tema":"chiaro"}', '$.tema', 'scuro') AS scelte;`],
  ]],
  ['Impostazioni e controlli', [
    ['Chiavi esterne', 'Alcuni programmi le tengono spente. `node:sqlite` le accende da solo.', `PRAGMA foreign_keys = ON;
PRAGMA foreign_keys;`, { cerca: 'foreign key' }],
    ['Elenco delle tabelle', 'Che cosa c’è nel database.', `SELECT name FROM sqlite_schema
WHERE type = 'table' ORDER BY name;`],
    ['Colonne di una tabella', 'Nome e tipo.', `SELECT name, type FROM pragma_table_info('gruppi');`],
    ['Perché è lento?', '`SCAN` legge tutta la tabella, `SEARCH` usa un indice.', `EXPLAIN QUERY PLAN
SELECT * FROM contatti WHERE cognome = 'Conti';`, { cerca: 'explain indice prestazioni' }],
    ['Versione della struttura', 'Un numero tuo, per sapere quali modifiche hai già fatto.', `PRAGMA user_version = 3;
PRAGMA user_version;`, { cerca: 'migrazioni' }],
    ['Copia di sicurezza', 'Un file nuovo, anche mentre l’app lavora.', `VACUUM INTO 'copia.db';`, { fermo: true, cerca: 'backup' }],
    ['Azione automatica', 'Parte da sola dopo una modifica.', `CREATE TABLE registro (cosa TEXT);
CREATE TRIGGER nuovo_gruppo AFTER INSERT ON gruppi BEGIN
  INSERT INTO registro VALUES ('aggiunto ' || NEW.nome);
END;
INSERT INTO gruppi (nome) VALUES ('Vicini');
SELECT cosa FROM registro;`, { cerca: 'trigger' }],
  ]],
]
