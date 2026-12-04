export const intro = 'Comandi che danno lo stesso risultato in SQLite e in PostgreSQL: li abbiamo eseguiti su tutti e due. Gli esempi usano tre tabelle: `contatti`, `gruppi` e `chiamate`.'

export const tabelle = [
  ['Leggere', [
    ['SELECT', 'Legge le colonne indicate. Con `*` le prende tutte.', `SELECT nome, telefono
FROM contatti
ORDER BY id LIMIT 3;`],
    ['WHERE', 'Tiene solo le righe che rispettano la condizione.', `SELECT nome FROM contatti
WHERE gruppo = 'Lavoro'
ORDER BY nome;`],
    ['AND, OR, NOT', 'Unisce più condizioni. Usa le parentesi per essere chiaro.', `SELECT nome FROM contatti
WHERE (gruppo = 'Amici' OR gruppo = 'Famiglia')
  AND NOT nome = 'Anna'
ORDER BY nome;`],
    ['ORDER BY', 'Mette in ordine. `DESC` significa al contrario.', `SELECT nome, gruppo FROM contatti
ORDER BY gruppo, nome DESC
LIMIT 4;`],
    ['LIMIT e OFFSET', 'Quante righe, saltandone alcune. Serve per dividere in pagine.', `SELECT nome FROM contatti
ORDER BY id LIMIT 2 OFFSET 2;`, { cerca: 'paginazione' }],
    ['DISTINCT', 'Toglie le ripetizioni.', `SELECT DISTINCT gruppo FROM contatti
ORDER BY gruppo;`, { cerca: 'doppioni unici' }],
    ['AS', 'Dà un altro nome alla colonna nel risultato.', `SELECT nome AS persona FROM contatti
WHERE id = 1;`],
    ['IN', 'Uno tra questi valori.', `SELECT nome FROM contatti
WHERE id IN (1, 4) ORDER BY id;`],
    ['BETWEEN', 'Tra due valori, estremi compresi.', `SELECT nome FROM contatti
WHERE id BETWEEN 2 AND 4 ORDER BY id;`],
    ['IS NULL', 'Il valore manca. `= NULL` non funziona mai.', `SELECT COUNT(*) AS senza_email
FROM contatti WHERE email IS NULL;`],
    ['LIKE', 'Cerca una parte di testo. `%` vale per qualsiasi cosa, `_` per un carattere.', `SELECT nome, cognome FROM contatti
WHERE cognome LIKE '%ar%';`, { cerca: 'contiene cercare' }],
    ['CASE', 'Sceglie un valore in base a una condizione.', `SELECT nome,
  CASE WHEN id < 3 THEN 'vecchio' ELSE 'nuovo' END AS tipo
FROM contatti WHERE id IN (1, 8) ORDER BY id;`, { cerca: 'if condizione' }],
    ['COALESCE', 'Il primo valore che non manca.', `SELECT COALESCE(NULL, 'Senza email') AS email;`],
    ['NULLIF', 'Diventa `NULL` se i due valori sono uguali. Trasforma un testo vuoto in «manca».', `SELECT COALESCE(NULLIF('', ''), 'Senza nome') AS nome;`],
  ]],
  ['Testi e numeri', [
    ['||', 'Unisce due testi.', `SELECT nome || ' ' || cognome AS intero
FROM contatti WHERE id = 1;`, { cerca: 'concatenare' }],
    ['UPPER e LOWER', 'Maiuscolo e minuscolo. `LENGTH` conta i caratteri.', `SELECT UPPER(nome) AS grande, LENGTH(nome) AS lettere
FROM contatti WHERE id = 1;`],
    ['TRIM e REPLACE', 'Toglie gli spazi ai lati, sostituisce una parte.', `SELECT REPLACE(TRIM('  333 000 '), ' ', '') AS numero;`],
    ['SUBSTR', 'Una parte del testo. Si conta da 1.', `SELECT SUBSTR('Trieste', 1, 3) AS inizio;`],
    ['ROUND', 'Arrotonda.', `SELECT ROUND(12.345, 1) AS euro;`],
    ['Divisione con i decimali', 'Tra due interi i decimali si perdono: scrivi un numero con la virgola.', `SELECT 7 / 2 AS intera, ROUND(7 / 2.0, 1) AS decimale;`],
  ]],
  ['Contare e raggruppare', [
    ['COUNT', 'Conta le righe.', `SELECT COUNT(*) AS totale FROM contatti;`],
    ['COUNT(DISTINCT …)', 'Conta i valori diversi.', `SELECT COUNT(DISTINCT gruppo) AS gruppi FROM contatti;`],
    ['GROUP BY', 'Un risultato per ogni gruppo.', `SELECT gruppo, COUNT(*) AS quanti
FROM contatti GROUP BY gruppo
ORDER BY quanti DESC, gruppo;`],
    ['HAVING', 'Filtra i gruppi. `WHERE` filtra le righe prima.', `SELECT gruppo, COUNT(*) AS quanti
FROM contatti GROUP BY gruppo
HAVING COUNT(*) > 2 ORDER BY gruppo;`],
    ['SUM, MIN, MAX', 'Somma, minimo e massimo.', `SELECT SUM(minuti) AS totale,
  MIN(minuti) AS corta, MAX(minuti) AS lunga
FROM chiamate;`],
    ['FILTER', 'Conta solo alcune righe, accanto al totale.', `SELECT COUNT(*) AS tutti,
  COUNT(*) FILTER (WHERE gruppo = 'Lavoro') AS colleghi
FROM contatti;`],
  ]],
  ['Collegare più tabelle', [
    ['JOIN', 'Unisce le righe che si corrispondono.', `SELECT c.nome, h.minuti
FROM contatti c
JOIN chiamate h ON h.contatto_id = c.id
ORDER BY h.id;`, { cerca: 'unire collegare due tabelle' }],
    ['LEFT JOIN', 'Tiene anche chi non ha corrispondenze.', `SELECT c.nome, COUNT(h.id) AS chiamate
FROM contatti c
LEFT JOIN chiamate h ON h.contatto_id = c.id
WHERE c.id <= 3
GROUP BY c.id, c.nome ORDER BY c.id;`],
    ['Chi non ha corrispondenze', 'Le persone mai chiamate.', `SELECT c.nome FROM contatti c
LEFT JOIN chiamate h ON h.contatto_id = c.id
WHERE h.id IS NULL
ORDER BY c.nome LIMIT 3;`],
    ['EXISTS', 'Controlla se esiste almeno una riga collegata.', `SELECT nome FROM contatti c
WHERE EXISTS (SELECT 1 FROM chiamate h
  WHERE h.contatto_id = c.id)
ORDER BY nome;`],
    ['Ricerca dentro una ricerca', 'Usa un risultato come valore.', `SELECT contatto_id, minuti FROM chiamate
WHERE minuti > (SELECT AVG(minuti) FROM chiamate);`, { cerca: 'subquery sottoquery' }],
    ['WITH', 'Dà un nome a una ricerca e la usa subito dopo.', `WITH totali AS (
  SELECT contatto_id, SUM(minuti) AS minuti
  FROM chiamate GROUP BY contatto_id
)
SELECT c.nome, t.minuti FROM totali t
JOIN contatti c ON c.id = t.contatto_id
ORDER BY t.minuti DESC;`, { cerca: 'cte' }],
    ['UNION', 'Mette in fila due risultati. `UNION ALL` tiene anche i doppioni.', `SELECT nome FROM gruppi
UNION
SELECT gruppo FROM contatti
ORDER BY nome;`],
    ['Tabella a ponte', 'Un contatto in più gruppi: serve una terza tabella.', `CREATE TABLE appartenenze (
  contatto_id INTEGER NOT NULL REFERENCES contatti (id) ON DELETE CASCADE,
  gruppo_id INTEGER NOT NULL REFERENCES gruppi (id) ON DELETE CASCADE,
  PRIMARY KEY (contatto_id, gruppo_id)
);
INSERT INTO appartenenze VALUES (1, 1), (1, 2);
SELECT g.nome FROM appartenenze a
JOIN gruppi g ON g.id = a.gruppo_id
WHERE a.contatto_id = 1 ORDER BY g.nome;`, { cerca: 'molti a molti relazione' }],
  ]],
  ['Classifiche e totali progressivi', [
    ['ROW_NUMBER', 'Numera le righe del risultato.', `SELECT ROW_NUMBER() OVER (ORDER BY nome) AS n, nome
FROM contatti ORDER BY n LIMIT 3;`],
    ['La più lunga per ognuno', 'Una riga sola per ogni contatto.', `SELECT contatto_id, minuti FROM (
  SELECT contatto_id, minuti, ROW_NUMBER() OVER (
    PARTITION BY contatto_id ORDER BY minuti DESC
  ) AS posto
  FROM chiamate
) AS ordinate
WHERE posto = 1 ORDER BY contatto_id;`, { cerca: 'ultimo primo per gruppo top' }],
    ['RANK', 'A pari merito stesso posto, e il successivo si salta.', `SELECT minuti, RANK() OVER (ORDER BY minuti DESC) AS posto
FROM chiamate ORDER BY posto;`],
    ['Totale progressivo', 'La somma fino a quella riga.', `SELECT id, minuti, SUM(minuti) OVER (ORDER BY id) AS finora
FROM chiamate ORDER BY id;`, { cerca: 'cumulativo saldo' }],
    ['LAG', 'Il valore della riga precedente.', `SELECT id, minuti,
  minuti - LAG(minuti) OVER (ORDER BY id) AS differenza
FROM chiamate ORDER BY id;`],
  ]],
  ['Scrivere', [
    ['INSERT', 'Aggiunge una riga. `RETURNING` mostra ciò che è stato salvato.', `INSERT INTO gruppi (nome) VALUES ('Palestra')
RETURNING id, nome;`],
    ['INSERT di più righe', 'Un comando solo: molto più veloce.', `INSERT INTO gruppi (nome) VALUES ('Palestra'), ('Vicini')
RETURNING nome;`],
    ['UPDATE', 'Modifica. Senza `WHERE` cambia **tutte** le righe.', `UPDATE contatti SET gruppo = 'Amici'
WHERE id = 2 RETURNING nome, gruppo;`],
    ['DELETE', 'Elimina. Senza `WHERE` svuota la tabella.', `DELETE FROM contatti
WHERE id = 8 RETURNING nome;`],
    ['ON CONFLICT', 'Se la riga esiste già, la aggiorna invece di dare errore.', `INSERT INTO gruppi (id, nome) VALUES (1, 'Parenti')
ON CONFLICT (id) DO UPDATE SET nome = excluded.nome
RETURNING id, nome;`, { cerca: 'upsert' }],
    ['Copiare da un’altra tabella', 'Le righe arrivano da una ricerca.', `INSERT INTO gruppi (nome)
SELECT DISTINCT gruppo || ' 2' FROM contatti
WHERE gruppo = 'Lavoro'
RETURNING nome;`],
    ['Transazione', 'Tutto o niente: `ROLLBACK` annulla, `COMMIT` conferma.', `BEGIN;
DELETE FROM chiamate;
ROLLBACK;
SELECT COUNT(*) AS ancora_qui FROM chiamate;`],
  ]],
  ['Creare e cambiare tabelle', [
    ['Regole sulle colonne', '`NOT NULL` obbliga, `UNIQUE` vieta i doppioni, `CHECK` controlla, `DEFAULT` dà un valore.', `CREATE TABLE prove (
  codice TEXT NOT NULL UNIQUE,
  eta INTEGER CHECK (eta >= 0),
  stato TEXT NOT NULL DEFAULT 'nuovo'
);
INSERT INTO prove (codice, eta) VALUES ('A1', 5)
RETURNING codice, stato;`, { cerca: 'vincoli constraint' }],
    ['REFERENCES', 'Collega due tabelle. `ON DELETE CASCADE` elimina anche le righe collegate.', `CREATE TABLE note (
  contatto_id INTEGER NOT NULL REFERENCES contatti (id) ON DELETE CASCADE,
  testo TEXT NOT NULL
);
INSERT INTO note VALUES (4, 'Ciao');
DELETE FROM contatti WHERE id = 4;
SELECT COUNT(*) AS note_rimaste FROM note;`, { cerca: 'chiave esterna foreign key' }],
    ['ALTER TABLE', 'Aggiunge una colonna. Si può anche rinominare o togliere.', `ALTER TABLE contatti ADD COLUMN citta TEXT;
ALTER TABLE contatti RENAME COLUMN citta TO comune;
SELECT nome, comune FROM contatti WHERE id = 1;`],
    ['CREATE INDEX', 'Rende più veloci le ricerche su una colonna.', `CREATE INDEX contatti_cognome ON contatti (cognome);
SELECT nome FROM contatti WHERE cognome = 'Conti';`, { cerca: 'veloce prestazioni' }],
    ['Indice senza doppioni', 'Vieta due righe uguali, solo dove la condizione è vera.', `CREATE UNIQUE INDEX email_unica ON contatti (email)
WHERE email <> '';
SELECT COUNT(*) AS contatti FROM contatti;`, { cerca: 'unique' }],
    ['CREATE VIEW', 'Dà un nome a una ricerca e la usa come una tabella.', `CREATE VIEW colleghi AS
  SELECT nome FROM contatti WHERE gruppo = 'Lavoro';
SELECT COUNT(*) AS colleghi FROM colleghi;`],
    ['DROP TABLE', 'Elimina la tabella con tutti i dati.', `DROP TABLE IF EXISTS chiamate;`],
  ]],
]
