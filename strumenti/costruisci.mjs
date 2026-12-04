// Costruisce manuale.html: un solo file, che funziona senza internet.
import { build } from 'esbuild'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { Marked } from 'marked'
import { pulito } from '../lettore/colora.js'
import { conUscita, esegui } from '../lettore/esegui.js'
import { licenze, pacchettiUsati } from './licenze.mjs'
import { leggiPassi, radice } from './passi.mjs'

const qui = dirname(fileURLToPath(import.meta.url))
const leggi = (...p) => readFileSync(join(radice, ...p), 'utf8').replace(/\r\n/g, '\n')
const problemi = []
const passi = leggiPassi()
const comuni = { bundle: true, write: false, metafile: true, minify: true, charset: 'utf8', legalComments: 'none', absWorkingDir: qui, nodePaths: [join(qui, 'node_modules')], define: { 'process.env.NODE_ENV': '"development"' } }
// Il motore del libro usa un pacchetto di questa cartella: per provarlo qui si unisce tutto in un modulo solo.
const motore = (await build({ ...comuni, entryPoints: [join(radice, 'lettore', 'motore.js')], format: 'esm', platform: 'node' })).outputFiles[0].text
const { jsxInJs } = await import(`data:text/javascript;base64,${Buffer.from(motore).toString('base64')}`)

const gruppi = [
  { id: 'p1', titolo: 'Si parte', etichetta: 'Si parte', capitoli: [1, 2] },
  { id: 'p2', titolo: 'Gli elementi riutilizzabili', etichetta: 'Elementi', capitoli: [3, 7] },
  { id: 'p3', titolo: 'Una cartella per pagina', etichetta: 'Pagine', capitoli: [8, 13] },
  { id: 'p4', titolo: 'Dati che restano', etichetta: 'Dati', capitoli: [14, 17] },
  { id: 'p5', titolo: 'Finire e riusare', etichetta: 'Finire', capitoli: [18, 21] },
  { id: 'p6', titolo: 'React a fondo', etichetta: 'React a fondo', capitoli: [22, 99] },
  { id: 'js', titolo: 'JavaScript, un’idea alla volta', etichetta: 'JavaScript' },
  { id: 'tab', titolo: 'Tabelle da consultare', etichetta: 'Tabelle' },
]

// ---------- Markdown ----------
let contesto
const figure = [], vive = []
const marked = new Marked({
  renderer: {
    code({ text, lang = '' }) {
      const [ling, ...resto] = lang.split(' ')
      if (ling === 'file') {
        const [file, righe] = resto
        if (!passi[contesto.passo]?.[file]) problemi.push(`${contesto.id}: il file ${file} non esiste nel passo ${contesto.passo}`)
        const r = righe?.replace('righe=', '')
        const tot = passi[contesto.passo]?.[file]?.split?.('\n').length ?? 0
        if (r && Number(r.split('-')[1]) > tot) problemi.push(`${contesto.id}: ${file} non arriva alla riga ${r}`)
        return `<figure class="codice" data-file="${file}"${r ? ` data-righe="${r}"` : ''}></figure>`
      }
      if (!ling) problemi.push(`${contesto.id}: blocco di codice senza lingua: ${text.slice(0, 40)}`)
      const prova = resto.includes('prova'), viva = resto.includes('viva')
      const alto = resto.find((x) => x.startsWith('alto='))?.slice(5)
      if (viva) vive.push({ contesto: contesto.id, ling, text })
      if (prova) figure.push({ contesto: contesto.id, text })
      return `<figure class="codice${prova ? ' prova' : ''}${viva ? ' viva' : ''}${resto.includes('disegno') ? ' disegno' : ''}" data-lingua="${ling}"${resto.includes('stretta') ? ' data-stretta' : ''}${alto ? ` data-alto="${alto}"` : ''}><pre><code>${pulito(text)}</code></pre>${prova ? `<output>@@USCITA${figure.length - 1}@@</output>` : ''}</figure>`
    },
    table(token) {
      const riga = (celle, t) => `<tr>${celle.map((c) => `<${t}>${this.parser.parseInline(c.tokens)}</${t}>`).join('')}</tr>`
      return `<div class="largo"><table><thead>${riga(token.header, 'th')}</thead><tbody>${token.rows.map((r) => riga(r, 'td')).join('')}</tbody></table></div>`
    },
  },
})
function rendi(md) {
  return md.split(/^:::(?=[a-z])/m).map((pezzo, i) => {
    if (i === 0) return marked.parse(pezzo)
    const fine = pezzo.search(/^:::$/m)
    if (fine < 0) throw new Error(`${contesto.id}: riquadro non chiuso`)
    const [, tipo, titolo, dentro] = /^(\w+) ?(.*)\n([\s\S]*)$/.exec(pezzo.slice(0, fine))
    const [corpo, soluzione] = dentro.split(/^\?\?\?$/m)
    return `<div class="${tipo}">${titolo ? `<p class="titoletto">${marked.parseInline(titolo)}</p>` : ''}${marked.parse(corpo)}${soluzione ? `<details class="soluzione"><summary>Mostra la soluzione</summary>${marked.parse(soluzione)}</details>` : ''}</div>${marked.parse(pezzo.slice(fine + 3))}`
  }).join('')
}
function daFile(cartella, nome, dati) {
  const [prima, ...resto] = leggi(cartella, nome).split('\n')
  if (!prima.startsWith('# ')) throw new Error(`${nome}: manca il titolo`)
  contesto = dati
  return { ...dati, titolo: prima.slice(2).replaceAll('`', '').trim(), html: rendi(resto.join('\n')) }
}

const pagine = []
for (const nome of readdirSync(join(radice, 'capitoli')).sort()) {
  const n = Number(nome.slice(0, 2))
  const numero = String(n).padStart(2, '0')
  // Dal capitolo 22 il progetto accanto al testo è la rubrica finita.
  const passo = n > 21 ? '20' : numero
  const gruppo = gruppi.find((g) => g.capitoli && n >= g.capitoli[0] && n <= g.capitoli[1]).id
  pagine.push(daFile('capitoli', nome, { id: `c${numero}`, numero: n, passo, gruppo, tipo: 'cap' }))
}
for (const nome of readdirSync(join(radice, 'javascript')).sort())
  pagine.push(daFile('javascript', nome, { id: `js-${nome.slice(3, -3)}`, gruppo: 'js', tipo: 'js' }))

// ---------- tabelle ----------
// Ogni riga: nome, spiegazione, codice e, se servono, altre indicazioni:
// html (pagina su cui provare un CSS o uno script), ling, alto, vedi (capitolo), cerca (altre parole), fermo (non si esegue).
const importa = (p) => import(pathToFileURL(join(radice, p)))
const risultati = JSON.parse(leggi('tabelle', 'sql-risultati.json'))
const tabelle = []
for (const [id, titolo, breve, linguaTab] of [
  ['js', 'JavaScript', 'JS', 'js'], ['ts', 'TypeScript', 'TS', 'ts'], ['jsx', 'React e JSX', 'JSX', 'jsx'], ['tsx', 'React con TypeScript', 'TSX', 'tsx'],
  ['sql', 'SQL comune', 'SQL', 'sql'], ['sqlite', 'SQLite', 'SQLite', 'sql'], ['postgresql', 'PostgreSQL', 'PostgreSQL', 'sql'],
  ['html', 'HTML', 'HTML', 'html'], ['css', 'CSS', 'CSS', 'css'], ['terminale', 'Terminale e cartelle', 'Terminale', 'terminale'], ['errori', 'Messaggi di errore', 'Errori', 'jsx'],
]) {
  const { intro, tabelle: gruppiVoci } = await importa(`tabelle/${id}.mjs`)
  const viste = new Set()
  const gruppiTab = []
  for (const [gruppo, righe, base] of gruppiVoci) {
    const vociGruppo = []
    for (const [n, cosa, k, o = {}] of righe) {
      const dove = `tabella ${breve}, ${n}`
      if (viste.has(n)) problemi.push(`${dove}: nome doppio`)
      viste.add(n)
      const l = o.ling ?? linguaTab
      const v = { n, c: marked.parseInline(cosa), k }
      if (l !== linguaTab) v.l = l
      const html = o.html ?? base?.html
      if (html !== undefined && l !== 'html') v.h = html
      if (o.alto ?? base?.alto) v.a = o.alto ?? base?.alto
      if (o.vedi) v.v = o.vedi
      if (o.cerca) v.x = o.cerca
      if (o.fermo ?? base?.fermo) v.f = 1
      if (l === 'js' && !v.f && v.h === undefined) {
        v.u = await esegui(conUscita(k))
        if (!v.u || (/Error: /.test(v.u) && !/errore/i.test(cosa))) problemi.push(`${dove}: ${v.u || 'non stampa niente'}`)
      }
      if (l === 'sql' && !v.f) {
        const r = risultati[`${id}:${n}`]
        if (r?.sql !== k) problemi.push(`${dove}: risultato da rifare (node strumenti/prova-sql.mjs)`)
        else v.u = r.esito
      }
      if (/^([jt]sx|ts)$/.test(l) && !v.f) try { jsxInJs(k, `x.${l}`) } catch (e) { problemi.push(`${dove}: ${e.message}`) }
      vociGruppo.push(v)
    }
    gruppiTab.push({ titolo: gruppo, voci: vociGruppo })
  }
  tabelle.push({ id, titolo, breve, lingua: linguaTab, intro: marked.parseInline(intro), gruppi: gruppiTab })
  pagine.push({ id: `t-${id}`, titolo: id === 'errori' ? titolo : `Tabella ${titolo}`.replace('Tabella Terminale', 'Terminale'), html: `<div data-tabella="${id}"></div>`, gruppo: 'tab', tipo: 'tab' })
}

for (const [i, f] of figure.entries()) {
  const uscita = await esegui(f.text)
  if (!uscita) problemi.push(`${f.contesto}: un esempio non stampa niente`)
  if (/^(Syntax|Reference)Error:/m.test(uscita)) problemi.push(`${f.contesto}: ${uscita}`)
  for (const p of pagine) p.html = p.html.replace(`@@USCITA${i}@@`, () => pulito(uscita))
}

// ---------- script ----------
const costruitoScript = await build({ ...comuni, entryPoints: [join(radice, 'lettore', 'libro.js')], format: 'iife' })
const costruitiPacchetti = await build({
  ...comuni, format: 'iife',
  stdin: { resolveDir: qui, contents: `import * as a from 'react'; import * as b from 'react-dom/client'; import * as c from 'react/jsx-runtime'; import * as d from 'react-router'; import * as e from 'react-dom'; window.__pacchetti = { react: a, 'react-dom/client': b, 'react/jsx-runtime': c, 'react-router': d, 'react-dom': e }` },
})
const script = costruitoScript.outputFiles[0].text
const pacchetti = costruitiPacchetti.outputFiles[0].text
const moduli = join(qui, 'node_modules')
const altri = licenze(moduli, [...pacchettiUsati([costruitoScript, costruitiPacchetti]), ...['familjen-grotesk', 'jetbrains-mono', 'literata'].map((f) => `@fontsource-variable/${f}`)])
writeFileSync(join(radice, 'LICENZE-TERZE-PARTI.md'), altri)

// ---------- copertina, linguette e pagine ----------
const icona = `data:image/svg+xml;base64,${readFileSync(join(radice, 'assets', 'icona.svg')).toString('base64')}`
const inizio = {
  id: 'inizio', titolo: 'React Pratico', gruppo: '', tipo: 'cap', passo: '20',
  html: `<div class="copertina"><img src="${icona}" alt="" width="104" height="104"><div><h1>React Pratico</h1><p>Daniele Gabrovec</p></div></div>${(contesto = { id: 'inizio', passo: '20' }, rendi(leggi('copertina.md')))}<p class="inizia"><a class="primo" href="#c01">Comincia dal capitolo 1</a><a id="riprendi" href="#c01" hidden></a></p><div class="sommario">${gruppi.map((g, i) => `<section style="--tinta:var(--t${i + 1})"><h2>${g.etichetta}</h2><ol>${pagine.filter((p) => p.gruppo === g.id).map((p) => `<li><a data-cap="${p.id}" href="#${p.id}">${p.numero ? `<span class="n">${p.numero}</span>` : ''}<span>${p.titolo}</span></a></li>`).join('')}</ol></section>`).join('')}</div><footer class="diritti"><p>© 2026 Daniele Gabrovec. Tutti i diritti riservati. Puoi leggere il libro e provare gli esempi per studiare. Per ogni altro uso serve il permesso dell’autore.</p><details><summary>Componenti di altri autori</summary>${marked.parse(altri.replace(/^# .*\n/, '').replace(/^## /gm, '### ')).replace(/<figure class="codice"[^>]*>(<pre>[^]*?<\/pre>)<\/figure>/g, '$1')}</details></footer>`,
}
const tutte = [inizio, ...pagine]
const htmlPagine = tutte.map((p, i) => {
  const prima = tutte[i - 1], dopo = tutte[i + 1]
  const piede = i === 0 ? '' : `${p.tipo === 'cap' ? '<label class="fatto"><input type="checkbox">Ho finito questo capitolo</label>' : ''}<nav class="avanti"><a href="#${prima.id}">Indietro: ${prima.titolo}</a>${dopo ? `<a href="#${dopo.id}">Avanti: ${dopo.titolo}</a>` : ''}</nav>`
  return `<article class="pagina" id="${p.id}" data-tipo="${p.tipo}"${p.passo ? ` data-passo="${p.passo}"` : ''} hidden>${i ? `<h1>${p.titolo}</h1>` : ''}${p.html}${piede}</article>`
}).join('\n')

// collegamenti interni
const id = new Set(tutte.map((p) => p.id))
for (const t of tabelle) for (const g of t.gruppi) for (const v of g.voci) if (v.v && !id.has(v.v)) problemi.push(`tabella ${t.breve}, ${v.n}: il capitolo ${v.v} non esiste`)
for (const v of vive) if (/x$/.test(v.ling)) try { jsxInJs(v.text, `x.${v.ling}`) } catch (e) { problemi.push(`${v.contesto}: ${e.message}`) }
for (const [, verso] of htmlPagine.matchAll(/href="#([^"]+)"/g)) if (!id.has(verso)) problemi.push(`collegamento senza pagina: #${verso}`)

// ---------- sorgenti dei passi, senza copie ----------
const testi = [], indici = new Map()
const passiCorti = Object.fromEntries(Object.entries(passi).map(([n, file]) => [n, Object.fromEntries(Object.entries(file).map(([p, t]) => {
  const chiave = JSON.stringify(t)
  if (!indici.has(chiave)) indici.set(chiave, testi.push(t) - 1)
  return [p, indici.get(chiave)]
}))]))
const { contattiIniziali } = await importa('progetto/passi/06/src/dati/contatti-iniziali.js')

// ---------- caratteri ----------
const carattere = (famiglia, file, stile = 'normal') => `@font-face{font-family:'${famiglia} Variable';font-style:${stile};font-weight:200 900;font-display:swap;src:url(data:font/woff2;base64,${readFileSync(join(qui, 'node_modules/@fontsource-variable', file)).toString('base64')}) format('woff2')}`
const stile = carattere('Literata', 'literata/files/literata-latin-wght-normal.woff2') + carattere('Literata', 'literata/files/literata-latin-wght-italic.woff2', 'italic') +
  carattere('Familjen Grotesk', 'familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2') + carattere('JetBrains Mono', 'jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2') + leggi('lettore', 'stile.css')

const perPagina = (s) => s.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--')
const dati = JSON.stringify({
  tabelle, testi, passi: passiCorti, iniziali: contattiIniziali,
  gruppi: gruppi.map(({ id, titolo }) => ({ id, titolo })),
  pagine: tutte.map(({ id, titolo, numero, gruppo }) => ({ id, titolo, numero, gruppo })),
}).replace(/</g, '\\u003c')
const linguette = gruppi.map((g, i) => `<button type="button" data-gruppo="${g.id}" style="--tinta:var(--t${i + 1})">${g.etichetta}</button>`).join('\n  ')

const pezzi = { ICONA: icona, STILE: stile, LINGUETTE: linguette, PAGINE: htmlPagine, DATI: dati, PACCHETTI: perPagina(pacchetti), SCRIPT: perPagina(script) }
const uscita = leggi('lettore', 'modello.html').replace(/\{\{([A-Z]+)\}\}/g, (_, n) => pezzi[n])
writeFileSync(join(radice, 'manuale.html'), uscita)

// ---------- i progetti finiti, pronti da usare ----------
// Se la cartella esiste già non la tocca: potrebbe contenere il lavoro di chi legge.
for (const [cartella, n] of [['rubrica', '20'], ['ricettario', '21']]) {
  const dove = join(radice, cartella)
  if (existsSync(dove)) continue
  for (const [p, t] of Object.entries(passi[n])) {
    mkdirSync(dirname(join(dove, p)), { recursive: true })
    writeFileSync(join(dove, p), t.base64 ? Buffer.from(t.base64, 'base64') : t)
  }
}
console.log(`manuale.html: ${(uscita.length / 1e6).toFixed(2)} MB, ${pagine.length} pagine, ${figure.length} esempi eseguiti, ${vive.length} esempi vivi, ${tabelle.reduce((n, t) => n + t.gruppi.reduce((m, g) => m + g.voci.length, 0), 0)} voci nelle tabelle, ${problemi.length} problemi`)
for (const p of problemi) console.log(' -', p)
process.exitCode = problemi.length ? 1 : 0
