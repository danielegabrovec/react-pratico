async function chiedi(indirizzo, opzioni) {
  const risposta = await fetch(indirizzo, opzioni)

  if (!risposta.ok) {
    throw new Error(`Il server ha risposto ${risposta.status}. Riprova.`)
  }
  return risposta.status === 204 ? null : risposta.json()
}

const conDati = (method, dati) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(dati),
})

export const leggiContatti = () => chiedi('/api/contatti')

export const creaContatto = (dati) =>
  chiedi('/api/contatti', conDati('POST', dati))

export const salvaContatto = (id, dati) =>
  chiedi(`/api/contatti/${id}`, conDati('PUT', dati))

export const eliminaContatto = (id) =>
  chiedi(`/api/contatti/${id}`, { method: 'DELETE' })
