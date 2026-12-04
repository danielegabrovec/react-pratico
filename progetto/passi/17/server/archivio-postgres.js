import pg from 'pg'
import { contattiIniziali } from '../src/dati/contatti-iniziali.js'

const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })

await db.query(`
  CREATE TABLE IF NOT EXISTS contatti (
    id        INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome      TEXT    NOT NULL,
    cognome   TEXT    NOT NULL,
    telefono  TEXT    NOT NULL,
    email     TEXT    NOT NULL,
    gruppo    TEXT    NOT NULL,
    preferito BOOLEAN NOT NULL,
    note      TEXT    NOT NULL
  )
`)

const inRiga = (c) => [
  c.nome, c.cognome, c.telefono, c.email, c.gruppo, c.preferito, c.note,
]

export async function tutti() {
  const { rows } = await db.query('SELECT * FROM contatti')
  return rows
}

export async function crea(contatto) {
  const { rows } = await db.query(
    `INSERT INTO contatti (nome, cognome, telefono, email, gruppo, preferito, note)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    inRiga(contatto),
  )
  return rows[0]
}

export async function aggiorna(id, contatto) {
  const { rows } = await db.query(
    `UPDATE contatti
     SET nome = $1, cognome = $2, telefono = $3, email = $4, gruppo = $5, preferito = $6, note = $7
     WHERE id = $8
     RETURNING *`,
    [...inRiga(contatto), id],
  )
  return rows[0]
}

export async function elimina(id) {
  const { rowCount } = await db.query('DELETE FROM contatti WHERE id = $1', [id])
  return rowCount > 0
}

if ((await tutti()).length === 0) {
  for (const contatto of contattiIniziali) {
    await crea(contatto)
  }
}
