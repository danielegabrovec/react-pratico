// Scatta le immagini del README dal libro vero. Per quella animata serve ffmpeg.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { radice } from './passi.mjs'

const dove = join(radice, 'immagini')
mkdirSync(dove, { recursive: true })
const libro = pathToFileURL(join(radice, 'manuale.html')).href
const browser = await chromium.launch()

async function apri(capitolo, { larga = 1440, alta = 900, scala = 1.25, scuro = false } = {}) {
  const pagina = await browser.newPage({ viewport: { width: larga, height: alta }, deviceScaleFactor: scala, colorScheme: scuro ? 'dark' : 'light' })
  await pagina.goto(`${libro}#${capitolo}`)
  if (larga > 1120) await pagina.locator('#app iframe').contentFrame().locator('body *').first().waitFor()
  await pagina.waitForTimeout(1200)
  return pagina
}
const scatta = async (pagina, nome) => {
  await pagina.waitForTimeout(500)
  await pagina.screenshot({ path: join(dove, `${nome}.png`) })
  await pagina.close()
}

// il libro con l'app accanto
let p = await apri('c12')
await p.locator('#app iframe').contentFrame().getByRole('link', { name: 'Nuovo' }).first().click()
await scatta(p, 'libro')

// una parola del codice apre la sua spiegazione
p = await apri('c09')
await p.locator('#c09 figure[data-file] a.via[href="#js-frecce"]').first().click()
await scatta(p, 'spiegazione')

// un esempio vivo di «React a fondo»
p = await apri('c29')
const esempio = p.locator('#c29 figure.viva').first()
await esempio.scrollIntoViewIfNeeded()
await esempio.frameLocator('iframe').getByRole('button', { name: 'Salotto' }).click()
await esempio.locator('output, iframe').last().scrollIntoViewIfNeeded()
await scatta(p, 'react-a-fondo')

// tema scuro e telefono
p = await apri('c07', { scuro: true })
await scatta(p, 'tema-scuro')
p = await apri('t-css', { larga: 390, alta: 800, scala: 2 })
await scatta(p, 'telefono')

// ---------- immagine animata: un pezzo delle tabelle finisce nel file ----------
p = await apri('c09', { larga: 1280, alta: 760, scala: 1 })
const cartella = mkdtempSync(join(tmpdir(), 'immagini-')), elenco = []
async function quadro(secondi, bersaglio) {
  // Un cerchio segna il punto che viene premuto.
  const b = bersaglio && await bersaglio.boundingBox()
  if (b) await p.evaluate(([x, y]) => {
    const d = document.createElement('div')
    d.id = 'dito'
    d.popover = 'manual'
    d.style = `position:fixed;inset:auto;left:${x - 17}px;top:${y - 17}px;width:34px;height:34px;margin:0;padding:0;border:3px solid #d1442f;border-radius:50%;background:#d1442f33`
    document.body.append(d)
    d.showPopover()
  }, [b.x + b.width / 2, b.y + b.height / 2])
  const file = join(cartella, `${elenco.length}.png`)
  await p.screenshot({ path: file })
  elenco.push([file, secondi])
  if (b) await p.evaluate(() => document.querySelector('#dito').remove())
}
await p.click('#viste [data-vista="file"]')
await p.locator('#albero [data-file="src/pagine/Contatti/Contatti.jsx"]').click()
await p.waitForTimeout(300)
const linguetta = p.locator('#gruppi [data-gruppo="tab"]')
await quadro(1.6)
await quadro(0.9, linguetta)
await linguetta.click()
await p.waitForTimeout(400)
const pannello = p.locator('#pannello'), casella = pannello.locator('[type="search"]')
await pannello.locator('[data-tab="jsx"]').click()
await quadro(1)
for (const testo of ['con', 'conto', 'conto alla', 'conto alla rovescia']) {
  await casella.fill(testo)
  await quadro(0.35)
}
const voce = pannello.locator('.voce', { hasText: 'Conto alla rovescia' }).first()
await quadro(0.9, voce.locator('summary'))
await voce.locator('summary').click()
await p.waitForTimeout(900)
await quadro(1.6)
const inserisci = voce.getByRole('button', { name: 'Inserisci nel file' })
await quadro(0.9, inserisci)
await inserisci.click()
await p.waitForTimeout(500)
await quadro(3.2)
await browser.close()

const lista = join(cartella, 'lista.txt')
writeFileSync(lista, [...elenco, elenco.at(-1)].map(([f, s]) => `file '${f.replaceAll('\\', '/')}'\nduration ${s}`).join('\n'))
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-vf', 'fps=20,mpdecimate,split[a][b];[a]palettegen=stats_mode=diff[c];[b][c]paletteuse=dither=none', '-fps_mode', 'vfr', '-final_delay', '350', join(dove, 'tabelle.gif')])
rmSync(cartella, { recursive: true })
console.log('Immagini pronte in', dove)
