import express from 'express'
import { contattoVuoto, controllaContatto } from '../src/dati/controllo.js'

const archivio = process.env.DATABASE_URL
  ? await import('./archivio-postgres.js')
  : await import('./archivio-sqlite.js')

const app = express()
app.use(express.json())

// Tiene solo i campi previsti e del tipo giusto, poi applica le regole del modulo.
function leggiCorpo(richiesta, risposta, prosegui) {
  const contatto = { ...contattoVuoto }
  for (const campo of Object.keys(contattoVuoto)) {
    const valore = richiesta.body?.[campo]
    if (typeof valore === typeof contattoVuoto[campo]) {
      contatto[campo] = valore
    }
  }

  const errori = controllaContatto(contatto)
  if (Object.keys(errori).length > 0) {
    return risposta.status(400).json({ errore: 'Dati non validi', errori })
  }
  richiesta.contatto = contatto
  prosegui()
}

// Un id che non è un numero non può esistere: si risponde subito.
app.param('id', (richiesta, risposta, prosegui, id) => {
  if (!/^\d{1,9}$/.test(id)) {
    return risposta.status(404).json({ errore: 'Contatto non trovato' })
  }
  prosegui()
})

app.get('/api/contatti', async (richiesta, risposta) => {
  risposta.json(await archivio.tutti())
})

app.post('/api/contatti', leggiCorpo, async (richiesta, risposta) => {
  risposta.status(201).json(await archivio.crea(richiesta.contatto))
})

app.put('/api/contatti/:id', leggiCorpo, async (richiesta, risposta) => {
  const id = Number(richiesta.params.id)
  const aggiornato = await archivio.aggiorna(id, richiesta.contatto)
  if (!aggiornato) {
    return risposta.status(404).json({ errore: 'Contatto non trovato' })
  }
  risposta.json(aggiornato)
})

app.delete('/api/contatti/:id', async (richiesta, risposta) => {
  const eliminato = await archivio.elimina(Number(richiesta.params.id))
  risposta.sendStatus(eliminato ? 204 : 404)
})

// Dopo «npm run build» lo stesso server consegna anche le pagine della rubrica.
app.use(express.static('dist'))
app.get('/{*pagina}', (richiesta, risposta) => {
  risposta.sendFile('index.html', { root: 'dist' })
})

const porta = process.env.PORT ?? 3001
app.listen(porta, 'localhost', () => {
  console.log(`Server della rubrica su http://localhost:${porta}`)
})
