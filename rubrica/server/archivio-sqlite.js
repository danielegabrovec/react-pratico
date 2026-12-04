import { DatabaseSync } from 'node:sqlite'
import { contattiIniziali } from '../src/dati/contatti-iniziali.js'

const db = new DatabaseSync(process.env.FILE_RUBRICA ?? 'rubrica.db')

db.exec(`
  CREATE TABLE IF NOT EXISTS contatti (
    id        INTEGER PRIMARY KEY,
    nome      TEXT    NOT NULL,
    cognome   TEXT    NOT NULL,
    telefono  TEXT    NOT NULL,
    email     TEXT    NOT NULL,
    gruppo    TEXT    NOT NULL,
    preferito INTEGER NOT NULL,
    note      TEXT    NOT NULL
  )
`)

// SQLite non ha il tipo vero/falso: salva 1 e 0.
const inRiga = (c) => [
  c.nome, c.cognome, c.telefono, c.email, c.gruppo, c.preferito ? 1 : 0, c.note,
]
const daRiga = (riga) => riga && { ...riga, preferito: riga.preferito === 1 }

export async function tutti() {
  return db.prepare('SELECT * FROM contatti').all().map(daRiga)
}

export async function crea(contatto) {
  const riga = db
    .prepare(
      `INSERT INTO contatti (nome, cognome, telefono, email, gruppo, preferito, note)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       RETURNING *`,
    )
    .get(...inRiga(contatto))
  return daRiga(riga)
}

export async function aggiorna(id, contatto) {
  const riga = db
    .prepare(
      `UPDATE contatti
       SET nome = ?, cognome = ?, telefono = ?, email = ?, gruppo = ?, preferito = ?, note = ?
       WHERE id = ?
       RETURNING *`,
    )
    .get(...inRiga(contatto), id)
  return daRiga(riga)
}

export async function elimina(id) {
  const esito = db.prepare('DELETE FROM contatti WHERE id = ?').run(id)
  return esito.changes > 0
}

if ((await tutti()).length === 0) {
  for (const contatto of contattiIniziali) {
    await crea(contatto)
  }
}
