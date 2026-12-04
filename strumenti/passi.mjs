// Ricostruisce il progetto com'è alla fine di ogni capitolo.
// progetto/passi/NN contiene soltanto i file nuovi o cambiati in quel capitolo;
// _passo.json elenca i file tolti ("togli") o gli unici da conservare ("solo").
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

export const radice = fileURLToPath(new URL('..', import.meta.url))
const cartellaPassi = join(radice, 'progetto', 'passi')
const binari = /\.(png|ico|jpg)$/

const elenca = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? elenca(p) : [p]
  })

export function leggiPassi() {
  const passi = {}
  let attuale = {}
  for (const numero of readdirSync(cartellaPassi).sort()) {
    const dir = join(cartellaPassi, numero)
    const fileRegole = join(dir, '_passo.json')
    const regole = existsSync(fileRegole) ? JSON.parse(readFileSync(fileRegole, 'utf8')) : {}
    const prossimo = {}
    for (const [p, testo] of Object.entries(attuale)) {
      if (regole.togli?.includes(p)) continue
      if (regole.solo && !regole.solo.includes(p)) continue
      prossimo[p] = testo
    }
    for (const p of elenca(dir)) {
      const nome = relative(dir, p).split(sep).join('/')
      if (nome === '_passo.json') continue
      prossimo[nome] = binari.test(nome)
        ? { base64: readFileSync(p).toString('base64') }
        : readFileSync(p, 'utf8').replace(/\r\n/g, '\n')
    }
    passi[numero] = prossimo
    attuale = prossimo
  }
  return passi
}
