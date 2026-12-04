export const intro = 'Ciò che vale solo per PostgreSQL. I comandi comuni ai due database stanno nella tabella SQL.'

export const tabelle = [
  ['Usarlo da Node', [
    ['Collegarsi', 'L’indirizzo con la password sta in una variabile, mai nel codice.', `import pg from 'pg'

const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })`, { ling: 'js', fermo: true, vedi: 'c17' }],
    ['Leggere', 'I valori vanno a parte, al posto di `$1` e `$2`.', `const { rows } = await db.query(
  'SELECT * FROM contatti WHERE gruppo = $1 ORDER BY nome',
  [gruppo],
)`, { ling: 'js', fermo: true, cerca: 'injection sicurezza parametri' }],
    ['Scrivere', '`RETURNING` evita una seconda richiesta.', `const { rows } = await db.query(
  'INSERT INTO contatti (nome, telefono) VALUES ($1, $2) RETURNING *',
  [nome, telefono],
)
const nuovo = rows[0]`, { ling: 'js', fermo: true }],
    ['Tutto o niente', 'La stessa connessione dall’inizio alla fine.', `const uno = await db.connect()
try {
  await uno.query('BEGIN')
  await uno.query('UPDATE conti SET euro = euro - $1 WHERE id = $2', [50, 1])
  await uno.query('UPDATE conti SET euro = euro + $1 WHERE id = $2', [50, 2])
  await uno.query('COMMIT')
} catch (e) {
  await uno.query('ROLLBACK')
  throw e
} finally {
  uno.release()
}`, { ling: 'js', fermo: true, cerca: 'transazione' }],
    ['Uno tra tanti valori', 'Con `ANY` passi un elenco intero.', `const { rows } = await db.query('SELECT * FROM contatti WHERE id = ANY($1)', [[1, 4, 7]])`, { ling: 'js', fermo: true, cerca: 'in elenco' }],
  ]],
  ['Tabelle e tipi', [
    ['Numero automatico', 'Ogni riga riceve da sola un `id` nuovo.', `CREATE TABLE note (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  testo TEXT NOT NULL
);
INSERT INTO note (testo) VALUES ('ciao') RETURNING id;`, { cerca: 'serial identity' }],
    ['Codice unico', 'Al posto del numero, difficile da indovinare.', `CREATE TABLE inviti (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL
);
INSERT INTO inviti (email) VALUES ('anna@example.com')
RETURNING length(id::text) AS lunghezza;`, { cerca: 'uuid' }],
    ['Soldi', '`NUMERIC` è esatto. `REAL` arrotonda: non usarlo per i prezzi.', `SELECT 0.1::real::float8 AS impreciso,
  0.1::numeric(10,2) AS esatto;`, { cerca: 'prezzo decimali euro' }],
    ['Vero e falso', 'C’è un tipo apposta.', `SELECT nome FROM contatti
WHERE preferito ORDER BY nome;`, { cerca: 'boolean' }],
    ['Cambiare tipo', 'I due punti doppi convertono.', `SELECT '42'::integer + 1 AS numero;`, { cerca: 'cast conversione' }],
    ['Elenco di valori ammessi', 'Un tipo tuo.', `CREATE TYPE stato AS ENUM ('nuovo', 'letto', 'chiuso');
SELECT 'letto'::stato AS stato, 'letto'::stato > 'nuovo' AS dopo;`, { cerca: 'enum' }],
    ['Elenco in una colonna', 'Più valori nella stessa riga.', `SELECT ARRAY['Amici', 'Lavoro'] AS gruppi,
  'Amici' = ANY (ARRAY['Amici', 'Lavoro']) AS amico;`, { cerca: 'array' }],
    ['Colonna calcolata', 'Si aggiorna da sola.', `CREATE TABLE righe (
  prezzo NUMERIC(10,2), quanti INTEGER,
  totale NUMERIC(10,2) GENERATED ALWAYS AS (prezzo * quanti) STORED
);
INSERT INTO righe (prezzo, quanti) VALUES (2.50, 4) RETURNING totale;`, { cerca: 'generated' }],
    ['Cambiare una colonna', 'Tipo, obbligo e valore predefinito.', `ALTER TABLE gruppi ALTER COLUMN nome SET DEFAULT 'Altro';
ALTER TABLE gruppi ADD CONSTRAINT nome_pieno CHECK (nome <> '');
INSERT INTO gruppi DEFAULT VALUES RETURNING nome;`, { cerca: 'migrazione' }],
  ]],
  ['Date', [
    ['Momento preciso', '`TIMESTAMPTZ` tiene conto del fuso orario: usalo per sapere quando è successo qualcosa.', `CREATE TABLE eventi (quando TIMESTAMPTZ NOT NULL DEFAULT now());
INSERT INTO eventi DEFAULT VALUES;
SELECT quando <= now() AS passato FROM eventi;`, { cerca: 'timestamp now adesso' }],
    ['Data all’italiana', 'Giorno, mese e anno.', `SELECT to_char(DATE '2027-05-12', 'DD/MM/YYYY') AS giorno;`],
    ['Aggiungere tempo', 'Giorni, mesi, ore.', `SELECT (DATE '2027-05-28' + INTERVAL '1 month')::date AS dopo;`, { cerca: 'interval giorni' }],
    ['Giorni tra due date', 'La differenza.', `SELECT DATE '2027-05-12' - DATE '2027-05-01' AS giorni;`],
    ['Raggruppare per mese', 'Riporta ogni data all’inizio del mese.', `SELECT date_trunc('month', giorno)::date AS mese, SUM(minuti) AS minuti
FROM chiamate GROUP BY mese ORDER BY mese;`],
    ['Estrarre una parte', 'Anno, mese, giorno della settimana.', `SELECT EXTRACT(YEAR FROM DATE '2027-05-12') AS anno,
  EXTRACT(ISODOW FROM DATE '2027-05-12') AS giorno;`],
    ['Tutti i giorni', 'Anche quelli senza dati: utile per i grafici.', `SELECT g::date AS giorno, COALESCE(SUM(c.minuti), 0) AS minuti
FROM generate_series(DATE '2027-05-02', DATE '2027-05-04', INTERVAL '1 day') g
LEFT JOIN chiamate c ON c.giorno = g::date
GROUP BY g ORDER BY g;`, { cerca: 'generate_series calendario' }],
  ]],
  ['Cercare nei testi', [
    ['ILIKE', 'Come `LIKE`, ma ignora le maiuscole.', `SELECT nome FROM contatti
WHERE nome ILIKE 'ANNA';`],
    ['Espressione regolare', 'La tilde confronta. Con l’asterisco ignora le maiuscole.', `SELECT nome FROM contatti
WHERE nome ~* '^a' ORDER BY nome;`, { cerca: 'regex' }],
    ['Ricerca per parole', 'Riconosce singolari e plurali in italiano.', `SELECT to_tsvector('italian', 'Comprare le mele verdi')
  @@ plainto_tsquery('italian', 'mela') AS trovato;`, { cerca: 'full text tsvector' }],
    ['Unire i valori di un gruppo', 'Più righe in un testo solo.', `SELECT string_agg(nome, ', ' ORDER BY nome) AS nomi
FROM contatti WHERE gruppo = 'Lavoro';`, { cerca: 'string_agg' }],
    ['Dividere un testo', 'In un elenco, o in righe.', `SELECT string_to_table('Anna,Marco', ',') AS nome;`],
  ]],
  ['JSON', [
    ['Leggere una voce', '`JSONB` è il tipo da usare.', `SELECT '{"nome":"Anna"}'::jsonb ->> 'nome' AS nome;`],
    ['Contiene?', 'Cerca una coppia nome e valore.', `SELECT '{"tema":"scuro","lingua":"it"}'::jsonb
  @> '{"tema":"scuro"}' AS scuro;`],
    ['Da elenco a righe', 'Ogni valore diventa una riga.', `SELECT valore FROM
jsonb_array_elements_text('["Amici","Lavoro"]') AS valore;`],
    ['Da righe a JSON', 'Un elenco di oggetti, pronto per un server.', `SELECT jsonb_agg(to_jsonb(g) ORDER BY g.id) AS dati FROM gruppi g;`],
    ['Cambiare una voce', 'Unisce i due: vince il secondo.', `SELECT '{"tema":"chiaro"}'::jsonb || '{"tema":"scuro"}' AS scelte;`],
    ['Contatto con le sue chiamate', 'Un oggetto con dentro un elenco, in una sola ricerca.', `SELECT jsonb_build_object(
  'nome', c.nome,
  'chiamate', (SELECT jsonb_agg(h.minuti ORDER BY h.id)
    FROM chiamate h WHERE h.contatto_id = c.id)
) AS contatto
FROM contatti c WHERE c.id = 1;`, { cerca: 'annidato' }],
  ]],
  ['Ricerche avanzate', [
    ['DISTINCT ON', 'La prima riga di ogni gruppo.', `SELECT DISTINCT ON (contatto_id) contatto_id, minuti
FROM chiamate ORDER BY contatto_id, minuti DESC;`, { cerca: 'ultimo per gruppo' }],
    ['LATERAL', 'Per ogni contatto, le sue ultime due chiamate.', `SELECT c.nome, h.minuti FROM contatti c
CROSS JOIN LATERAL (
  SELECT minuti FROM chiamate
  WHERE contatto_id = c.id ORDER BY id DESC LIMIT 2
) h ORDER BY c.nome, h.minuti;`, { cerca: 'top n' }],
    ['Percentuale sul totale', 'Il totale resta disponibile in ogni riga.', `SELECT gruppo, round(100.0 * count(*) / sum(count(*)) OVER (), 1) AS percento
FROM contatti GROUP BY gruppo ORDER BY gruppo;`],
    ['MERGE', 'Aggiorna se c’è, aggiunge se manca.', `MERGE INTO gruppi g
USING (VALUES (1, 'Parenti'), (99, 'Nuovo')) AS n (id, nome) ON g.id = n.id
WHEN MATCHED THEN UPDATE SET nome = n.nome
WHEN NOT MATCHED THEN INSERT (id, nome) VALUES (n.id, n.nome);
SELECT id, nome FROM gruppi WHERE id IN (1, 99) ORDER BY id;`],
    ['Lavori in coda', 'Due programmi non prendono mai la stessa riga.', `SELECT id FROM chiamate
ORDER BY id LIMIT 1
FOR UPDATE SKIP LOCKED;`, { cerca: 'coda lock' }],
    ['Vista conservata', 'Il risultato resta salvato finché non lo aggiorni.', `CREATE MATERIALIZED VIEW per_gruppo AS
  SELECT gruppo, count(*) AS quanti FROM contatti GROUP BY gruppo;
REFRESH MATERIALIZED VIEW per_gruppo;
SELECT count(*) AS righe FROM per_gruppo;`, { cerca: 'materialized' }],
  ]],
  ['Velocità', [
    ['Perché è lento?', 'Esegue la ricerca e dice quanto ci ha messo ogni parte.', `EXPLAIN ANALYZE
SELECT * FROM contatti WHERE cognome = 'Conti';`, { fermo: true, cerca: 'explain indice' }],
    ['Indice senza fermare l’app', 'Più lento da creare, ma nessuno aspetta.', `CREATE INDEX CONCURRENTLY contatti_cognome ON contatti (cognome);`, { fermo: true }],
    ['Indice per i JSON', 'Rende veloce `@>`.', `CREATE INDEX preferenze_dati ON preferenze USING gin (dati);`, { fermo: true, cerca: 'gin' }],
  ]],
  ['Utenti e amministrazione', [
    ['Utente dell’app', 'Può leggere e scrivere, non cambiare le tabelle.', `CREATE ROLE app LOGIN PASSWORD 'scegline-una-lunga';
GRANT USAGE ON SCHEMA public TO app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO app;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO app;`, { fermo: true, cerca: 'permessi grant ruolo' }],
    ['Ognuno vede le sue righe', 'La regola sta nel database, non nel codice.', `ALTER TABLE note ENABLE ROW LEVEL SECURITY;
CREATE POLICY solo_mie ON note
  USING (utente = current_setting('app.utente')::integer);`, { fermo: true, cerca: 'rls sicurezza policy' }],
    ['Elenco delle tabelle', 'Che cosa c’è nel database.', `SELECT table_name FROM information_schema.tables
WHERE table_schema = current_schema()
ORDER BY table_name;`],
    ['Ora dell’ultima modifica', 'Una funzione che parte a ogni aggiornamento.', `ALTER TABLE gruppi ADD COLUMN cambiato TIMESTAMPTZ;
CREATE FUNCTION segna_ora() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.cambiato = now();
  RETURN NEW;
END $$;
CREATE TRIGGER ora BEFORE UPDATE ON gruppi
  FOR EACH ROW EXECUTE FUNCTION segna_ora();
UPDATE gruppi SET nome = 'Parenti' WHERE id = 1
RETURNING cambiato IS NOT NULL AS segnata;`, { cerca: 'trigger' }],
    ['Copia di sicurezza', 'Da terminale. Si ripristina con `pg_restore`.', `pg_dump --format=custom --file=rubrica.dump rubrica`, { ling: 'terminale', fermo: true, cerca: 'backup' }],
    ['Comandi di psql', 'Tabelle, struttura di una tabella, uscita.', `\\dt
\\d contatti
\\q`, { ling: 'testo', fermo: true, cerca: 'terminale' }],
  ]],
]
