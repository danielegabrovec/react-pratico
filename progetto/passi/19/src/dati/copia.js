import { contattoVuoto, controllaContatto } from './controllo.js'

export function scaricaCopia(contatti) {
  const testo = JSON.stringify(contatti, null, 2)
  const file = new Blob([testo], { type: 'application/json' })
  const collegamento = document.createElement('a')

  collegamento.href = URL.createObjectURL(file)
  collegamento.download = 'rubrica.json'
  collegamento.click()
  URL.revokeObjectURL(collegamento.href)
}

export async function leggiCopia(file) {
  const letti = JSON.parse(await file.text())

  return letti
    .map((contatto) => ({ ...contattoVuoto, ...contatto }))
    .filter((contatto) => Object.keys(controllaContatto(contatto)).length === 0)
}
