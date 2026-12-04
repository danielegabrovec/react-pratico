import { concetti, lingua, pulito, righeHtml } from './colora.js'
import { conUscita, esegui, mostra } from './esegui.js'
import { jsxInJs, moduloCss, paginaEsempio, paginaProgetto, risolvi } from './motore.js'
import { cercaVoci, creaTabelle, figuraVoce, nomeVoce, preparaVoci } from './tabelle.js'

const $ = (s, dove = document) => dove.querySelector(s)
const $$ = (s, dove = document) => [...dove.querySelectorAll(s)]
const dati = JSON.parse($('#dati').textContent)
const pacchetti = $('#pacchetti').textContent
const banco = $('#banco')
const testo = $('#testo')
const titoli = Object.fromEntries(dati.pagine.map((p) => [p.id, p]))
const voci = preparaVoci(dati.tabelle)
const scuro = () => document.documentElement.dataset.tema === 'scuro'

// Se il browser vieta il salvataggio, il libro funziona lo stesso.
const memoria = {
  leggi(k, altrimenti) {
    try { return JSON.parse(localStorage.getItem(`react-pratico:${k}`)) ?? altrimenti } catch { return altrimenti }
  },
  scrivi(k, v) {
    try { localStorage.setItem(`react-pratico:${k}`, JSON.stringify(v)) } catch { /* niente salvataggio */ }
  },
}

let aperta = 'inizio'
let passo = '20'
let fileAperto = ''
let modifiche = {}
let mostraJs = false

const originale = (p) => Object.fromEntries(Object.entries(dati.passi[p]).map(([f, k]) => [f, dati.testi[k]]))
const progetto = () => ({ ...originale(passo), ...modifiche })
// Dal capitolo 22 in poi il progetto è quello finito: non c'è niente da confrontare.
const precedente = (p) => {
  if (titoli[aperta].numero > 21) return null
  const prima = String(Number(p) - 1).padStart(2, '0')
  return dati.passi[prima] && p !== '21' ? originale(prima) : null
}
const statoFile = (p, f) => {
  const prima = precedente(p)
  if (!prima) return ''
  if (!(f in prima)) return 'nuovo'
  return dati.passi[p][f] === dati.passi[String(Number(p) - 1).padStart(2, '0')][f] ? '' : 'cambiato'
}

// Righe presenti adesso e assenti nel capitolo precedente.
function righeNuove(prima, dopo) {
  const a = prima.split('\n'), b = dopo.split('\n')
  const t = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1])
  const nuove = new Set()
  let i = 0, j = 0
  while (j < b.length) {
    if (i < a.length && a[i] === b[j]) { i++; j++ }
    else if (i < a.length && t[i + 1][j] >= t[i][j + 1]) i++
    else nuove.add(j++)
  }
  return nuove
}

function codiceHtml(codice, ling, { nuove, da = 1, a = Infinity, collegamenti = true, intero = false } = {}) {
  return righeHtml(intero ? codice : codice.replace(/\n$/, ''), ling, collegamenti)
    .map((r, i) => (i + 1 < da || i + 1 > a ? '' : `<span class="r${nuove?.has(i) ? ' nuova' : ''}">${r || ' '}\n</span>`))
    .join('')
}

// Minuscola solo l’iniziale, e non nelle sigle come JSON.
const minuscolo = (t) => (/^[A-Z]{2}/.test(t) ? t : t[0].toLowerCase() + t.slice(1))
const pillole = (codice, ling) => {
  const c = concetti(codice, ling)
  return c.length ? `<p class="pillole">JavaScript in questo codice: ${c.map((id) => `<a class="via" href="#${id}">${minuscolo(titoli[id].titolo)}</a>`).join(', ')}</p>` : ''
}

// ---------- codice dentro i capitoli ----------
function disegnaCodice(fig) {
  const f = fig.dataset.file
  if (f) {
    const p = fig.closest('.pagina').dataset.passo
    const codice = originale(p)[f]
    const prima = precedente(p)
    const stato = statoFile(p, f)
    const [da, a] = (fig.dataset.righe ?? '1-9999').split('-').map(Number)
    const nuove = stato === 'cambiato' ? righeNuove(prima[f], codice) : null
    const jsx = /\.[jt]sx$/.test(f)
    const nota = { nuovo: 'file nuovo', cambiato: 'aggiornato: evidenziate le righe nuove' }[stato] ?? ''
    fig.codice = codice.split('\n').slice(da - 1, a).join('\n')
    fig.innerHTML = `<figcaption><span class="percorso">${f}</span>${nota ? `<span class="stato">${nota}</span>` : ''}<span class="tasti">${jsx ? '<button type="button" data-fa="js" aria-pressed="false">Vedi il JavaScript</button>' : ''}<button type="button" data-fa="apri">Apri nel progetto</button><button type="button" data-fa="copia">Copia</button></span></figcaption><pre tabindex="0"><code>${codiceHtml(codice, lingua(f), { nuove, da, a })}</code></pre>${pillole(fig.codice, lingua(f))}`
    fig.intero = codice
    fig.rifai = () => codiceHtml(codice, lingua(f), { nuove, da, a })
  } else {
    const ling = fig.dataset.lingua
    const codice = $('code', fig).textContent
    fig.codice = codice
    const prova = fig.classList.contains('prova'), viva = fig.classList.contains('viva')
    $('pre', fig).tabIndex = 0
    if (ling !== 'terminale') $('code', fig).innerHTML = codiceHtml(codice, ling, { collegamenti: !fig.closest('[data-tipo="js"], .tabelle') })
    const tasti = document.createElement('figcaption')
    tasti.innerHTML = `<span class="percorso">${{ terminale: 'Terminale', js: 'JavaScript', ts: 'TypeScript', jsx: 'JSX', tsx: 'TSX', css: 'CSS', html: 'HTML', sql: 'SQL', json: 'JSON' }[ling] ?? (fig.classList.contains('disegno') ? 'Schema' : 'Testo')}</span><span class="tasti">${prova || viva ? '<button type="button" data-fa="modifica">Modifica</button>' : ''}${prova ? '<button type="button" data-fa="esegui">Esegui</button>' : ''}${fig.dataset.voce && /^(jsx?|css)$/.test(ling) ? '<button type="button" data-fa="inserisci">Inserisci nel file</button>' : ''}<button type="button" data-fa="copia">Copia</button></span>`
    fig.prepend(tasti)
    if (viva) {
      fig.insertAdjacentHTML('beforeend', '<div class="vivo"></div><output class="registro" hidden></output>')
      inVista.observe(fig)
    }
  }
  fig.dataset.pronto = ''
}

// ---------- esempi vivi: partono quando arrivano sullo schermo ----------
const inVista = new IntersectionObserver((viste) => {
  for (const v of viste) if (v.isIntersecting) { inVista.unobserve(v.target); vivi(v.target) }
}, { rootMargin: '250px' })
function vivi(fig) {
  const dentro = $('.vivo', fig), registro = $('.registro', fig)
  const riquadro = document.createElement('iframe')
  riquadro.title = 'Risultato dell’esempio'
  riquadro.style.height = `${fig.dataset.alto ?? dentro.offsetHeight}px`
  registro.textContent = ''
  registro.hidden = true
  try {
    const { lingua: ling, html, stretta } = fig.dataset
    riquadro.srcdoc = paginaEsempio({ ling, html, stretta: stretta !== undefined, codice: $('textarea', fig)?.value ?? fig.codice }, pacchetti, dati.iniziali, scuro(), mostra)
    dentro.replaceChildren(riquadro)
  } catch (e) {
    avvisaFigura(fig, e.message)
  }
}
function avvisaFigura(fig, testo) {
  const registro = $('.registro', fig)
  registro.hidden = false
  registro.insertAdjacentHTML('beforeend', `<span class="avviso">${pulito(testo)}\n</span>`)
}
// Gli esempi delle pagine chiuse si spengono, così non consumano memoria.
const spegni = (fig) => { $('.vivo', fig)?.replaceChildren(); inVista.unobserve(fig); inVista.observe(fig) }
addEventListener('message', (e) => {
  const fig = $$('figure.viva .vivo iframe').find((x) => x.contentWindow === e.source)?.closest('figure')
  if (!fig) return
  const { rubrica: tipo, testo: scritto, alto, avviso } = e.data
  if (tipo === 'altezza') $('iframe', fig).style.height = `${Math.min(680, Math.max(48, alto, fig.dataset.alto ?? 0))}px`
  if (tipo === 'errore' || avviso) avvisaFigura(fig, scritto)
  else if (tipo === 'registro') {
    const registro = $('.registro', fig)
    registro.hidden = false
    registro.append(`${scritto}\n`)
    while (registro.childNodes.length > 60) registro.firstChild.remove()
    registro.scrollTop = registro.scrollHeight
  }
  if (tipo === 'pronto' && fig.dataset.scrive !== undefined) $('textarea', fig).focus()
  if (tipo === 'pronto' || tipo === 'errore') fig.dataset.partito = tipo
})
let attesaEsempio
document.addEventListener('input', (e) => {
  const fig = e.target.closest('figure.viva')
  if (!fig) return
  clearTimeout(attesaEsempio)
  attesaEsempio = setTimeout(() => { fig.toggleAttribute('data-scrive', document.activeElement === e.target); vivi(fig) }, 600)
})

async function copia(codice, tasto) {
  try { await navigator.clipboard.writeText(codice) } catch {
    const t = document.createElement('textarea')
    t.value = codice
    document.body.append(t)
    t.select()
    document.execCommand('copy')
    t.remove()
  }
  const prima = tasto.textContent
  tasto.textContent = 'Copiato'
  setTimeout(() => { tasto.textContent = prima }, 1400)
}

document.addEventListener('click', async (e) => {
  const tasto = e.target.closest('figure.codice [data-fa]')
  if (!tasto) return
  const fig = tasto.closest('figure.codice')
  const cosa = tasto.dataset.fa
  if (cosa === 'copia') copia($('textarea', fig)?.value ?? fig.codice, tasto)
  if (cosa === 'apri') apriFile(fig.dataset.file)
  if (cosa === 'inserisci') inserisci($('textarea', fig)?.value ?? fig.codice, fig.dataset.lingua, tasto)
  if (cosa === 'js') {
    const acceso = tasto.getAttribute('aria-pressed') !== 'true'
    tasto.setAttribute('aria-pressed', acceso)
    tasto.textContent = acceso ? 'Torna al JSX' : 'Vedi il JavaScript'
    $('code', fig).innerHTML = acceso ? codiceHtml(jsxInJs(fig.intero, fig.dataset.file), 'js') : fig.rifai()
  }
  if (cosa === 'modifica') {
    const area = document.createElement('textarea')
    area.className = 'libera'
    area.spellcheck = false
    area.setAttribute('aria-label', 'Codice da modificare')
    area.value = fig.codice
    area.rows = fig.codice.split('\n').length + 1
    $('pre', fig).replaceWith(area)
    tasto.remove()
    area.focus()
  }
  if (cosa === 'esegui') {
    const uscita = $('output', fig)
    uscita.textContent = '…'
    uscita.textContent = (await esegui((fig.dataset.voce ? conUscita : String)($('textarea', fig)?.value ?? fig.codice))) || '(non stampa niente)'
  }
})

// ---------- banco: app, file e approfondimenti ----------
const riquadro = () => $('#app iframe')
function avviaApp() {
  const errore = $('#errore')
  errore.hidden = true
  const nuovo = document.createElement('iframe')
  nuovo.title = 'La rubrica a questo punto del lavoro'
  try {
    nuovo.srcdoc = paginaProgetto(progetto(), pacchetti, dati.iniziali, scuro())
  } catch (e) {
    errore.textContent = e.message
    errore.hidden = false
    return
  }
  riquadro().replaceWith(nuovo)
  $('#indirizzo').value = '/'
}
addEventListener('message', (e) => {
  if (e.source !== riquadro()?.contentWindow) return
  if (e.data.rubrica === 'indirizzo') $('#indirizzo').value = e.data.testo
  if (e.data.rubrica === 'pronto') {
    banco.dataset.pronta = passo
    // L'app ripartita non deve rubare il cursore a chi sta scrivendo.
    if (scrive) $('#area').focus()
  }
  if (e.data.rubrica === 'errore') {
    $('#errore').textContent = e.data.testo
    $('#errore').hidden = false
  }
})
$('#vai').addEventListener('submit', (e) => {
  e.preventDefault()
  riquadro().contentWindow.postMessage({ vai: $('#indirizzo').value }, '*')
})

function vista(nome) {
  banco.dataset.vista = nome
  $$('#viste button').forEach((b) => b.setAttribute('aria-selected', b.dataset.vista === nome))
  document.body.classList.add('banco-aperto')
}
$('#viste').addEventListener('click', (e) => {
  const v = e.target.closest('[data-vista]')?.dataset.vista
  if (v === 'file' && !fileAperto) apriFile('src/App.jsx')
  else if (v) vista(v)
})
$('#ricarica').addEventListener('click', () => { modifiche = {}; avviaApp(); if (fileAperto) disegnaFile() })
$('#allarga').addEventListener('click', (e) => {
  const largo = document.body.classList.toggle('banco-largo')
  e.currentTarget.textContent = largo ? 'Riduci' : 'Allarga'
})
$('#chiudi').addEventListener('click', () => document.body.classList.remove('banco-aperto', 'banco-largo'))
$('#apri-banco').addEventListener('click', () => vista('app'))

function albero() {
  const file = Object.keys(dati.passi[passo]).sort((a, b) => {
    const x = a.split('/'), y = b.split('/')
    for (let i = 0; ; i++) {
      const fx = i === x.length - 1, fy = i === y.length - 1
      if (fx !== fy) return fx ? 1 : -1
      if (x[i] !== y[i] || fx) return x[i].localeCompare(y[i])
    }
  })
  let html = '', aperte = []
  for (const f of file) {
    const cartelle = f.split('/').slice(0, -1)
    let uguali = 0
    while (uguali < aperte.length && aperte[uguali] === cartelle[uguali]) uguali++
    html += '</ul></details></li>'.repeat(aperte.length - uguali)
    for (const c of cartelle.slice(uguali)) {
      const dentro = [...cartelle.slice(0, cartelle.indexOf(c) + 1)].join('/')
      const aperta = dentro === 'src' || dentro.split('/').length < 2 || fileAperto.startsWith(`${dentro}/`) || file.some((x) => x.startsWith(`${dentro}/`) && statoFile(passo, x))
      html += `<li><details${aperta ? ' open' : ''}><summary>${c}</summary><ul>`
    }
    aperte = cartelle
    const s = statoFile(passo, f)
    html += `<li><button type="button" data-file="${f}"${f === fileAperto ? ' aria-current="true"' : ''}>${f.split('/').pop()}${s ? `<small>${s}</small>` : ''}</button></li>`
  }
  const dentro = $('#albero'), prima = dentro.scrollTop
  dentro.innerHTML = `<ul>${html}${'</ul></details></li>'.repeat(aperte.length)}</ul>`
  dentro.scrollTop = prima
}
$('#albero').addEventListener('click', (e) => {
  const f = e.target.closest('[data-file]')?.dataset.file
  if (f) apriFile(f)
})
function apriFile(f) {
  fileAperto = f
  mostraJs = false
  delete banco.dataset.modifica
  albero()
  disegnaFile()
  vista('file')
  $('#carta').scrollTo(0, 0)
  portaInVista($('#albero'), $('#albero [aria-current]'))
}
// scrollIntoView sposterebbe anche i riquadri esterni: qui si muove solo quello giusto.
function portaInVista(dove, cosa) {
  if (!cosa) return
  const a = dove.getBoundingClientRect(), b = cosa.getBoundingClientRect()
  if (b.top < a.top || b.bottom > a.bottom) dove.scrollTop += b.top - a.top - a.height / 3
}
function disegnaFile() {
  const codice = progetto()[fileAperto]
  if (codice === undefined) { fileAperto = ''; $('#sorgente').innerHTML = ''; return }
  $('#nome-file').textContent = fileAperto
  const tastoJs = $('#vedi-js'), tastoModifica = $('#modifica')
  tastoJs.hidden = !/\.[jt]sx$/.test(fileAperto)
  tastoJs.textContent = mostraJs ? 'Torna al JSX' : 'Vedi il JavaScript'
  tastoModifica.hidden = !/^src\/.*\.(jsx?|css)$/.test(fileAperto) || mostraJs
  tastoModifica.textContent = banco.dataset.modifica === undefined ? 'Modifica' : 'Fine'
  const pre = $('#sorgente'), area = $('#area')
  area.hidden = banco.dataset.modifica === undefined
  if (codice.base64) { pre.innerHTML = `<code><img alt="" src="data:image/png;base64,${codice.base64}"></code>`; return }
  if (mostraJs) { pre.innerHTML = `<code>${codiceHtml(jsxInJs(codice, fileAperto), 'js')}</code>`; return }
  const nuove = statoFile(passo, fileAperto) === 'cambiato' ? righeNuove(precedente(passo)[fileAperto], codice) : null
  pre.innerHTML = `<code>${codiceHtml(codice, lingua(fileAperto), { nuove, collegamenti: area.hidden, intero: !area.hidden })}</code>`
  if (!area.hidden && area.value !== codice) area.value = codice
}
$('#vedi-js').addEventListener('click', () => { mostraJs = !mostraJs; delete banco.dataset.modifica; disegnaFile() })
$('#modifica').addEventListener('click', () => {
  if (banco.dataset.modifica === undefined) banco.dataset.modifica = ''
  else delete banco.dataset.modifica
  disegnaFile()
  if (banco.dataset.modifica === '') $('#area').focus()
})
let attesa, scrive = false
$('#area').addEventListener('input', (e) => {
  modifiche[fileAperto] = e.target.value
  disegnaFile()
  clearTimeout(attesa)
  attesa = setTimeout(() => { scrive = document.activeElement === $('#area'); avviaApp() }, 700)
})
$('#area').addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || e.shiftKey) return
  e.preventDefault()
  scriviQui(e.target, '  ')
})
// Come se lo scrivessi tu: così Ctrl+Z annulla.
function scriviQui(area, testo) {
  area.focus()
  if (!document.execCommand('insertText', false, testo)) {
    area.setRangeText(testo, area.selectionStart, area.selectionEnd, 'end')
    area.dispatchEvent(new Event('input', { bubbles: true }))
  }
}
// Mette un pezzo delle tabelle nel file in modifica, con le importazioni al loro posto.
function inserisci(codice, ling, tasto) {
  const css = fileAperto.endsWith('.css')
  const dillo = (t) => { const prima = tasto.dataset.nome ??= tasto.textContent; tasto.textContent = t; setTimeout(() => { tasto.textContent = prima }, 2600) }
  if (!/^src\/.*\.(jsx?|css)$/.test(fileAperto) || (ling === 'css') !== css) {
    vista('file')
    if (!fileAperto) disegnaFile()
    accostaPannello()
    dillo(ling === 'css' ? 'Prima apri un file .css' : 'Prima apri un file .jsx')
    return
  }
  if (banco.dataset.modifica === undefined) { mostraJs = false; banco.dataset.modifica = ''; disegnaFile() }
  vista('file')
  accostaPannello()
  const area = $('#area')
  const righe = codice.split('\n')
  // Un nome già importato non si importa due volte.
  const presenti = new Set([...area.value.matchAll(/^import .*\{([^}]*)\}/gm)].flatMap((m) => m[1].split(',').map((n) => n.trim())))
  const importa = righe.filter((r) => /^import .*['"]$/.test(r) && !area.value.includes(r))
    .map((r) => r.replace(/\{([^}]*)\}/, (_, nomi) => {
      const nuovi = nomi.split(',').map((n) => n.trim()).filter((n) => n && !presenti.has(n))
      return nuovi.length ? `{ ${nuovi.join(', ')} }` : ''
    }))
    .filter((r) => !/^import +from/.test(r))
  let resto = righe.filter((r) => !/^import .*['"]$/.test(r)).join('\n').trim()
  if (/export default/.test(area.value)) resto = resto.replace(/^export default (?=function|class)/m, '').replace(/\n*^export default \w+$/m, '')
  let inizio = area.selectionEnd
  if (importa.length) {
    const testa = `${importa.join('\n')}\n`
    area.setSelectionRange(0, 0)
    scriviQui(area, testa)
    inizio += testa.length
  }
  area.setSelectionRange(inizio, inizio)
  // Una funzione intera va staccata dal resto con una riga vuota.
  const sopra = area.value.slice(0, inizio), staccata = /^(function|class|const|export)\b/.test(resto)
  const aCapo = !resto.includes('\n') || !sopra || sopra.endsWith('\n\n') ? ''
    : sopra.endsWith('\n') ? (staccata ? '\n' : '') : staccata ? '\n\n' : '\n'
  const sotto = area.value.slice(inizio)
  const coda = !resto.includes('\n') || (sotto && !sotto.trim()) ? '' : staccata && sotto && !sotto.startsWith('\n') ? '\n\n' : '\n'
  scriviQui(area, aCapo + resto + coda)
  area.setSelectionRange(inizio + aCapo.length, inizio + aCapo.length + resto.length)
  const riga = area.value.slice(0, inizio).split('\n').length
  $('#carta').scrollTop = Math.max(0, (riga - 4) * parseFloat(getComputedStyle(area).lineHeight))
  dillo('Inserito')
}

// Gli hook scritti da noi, come useContatti, portano alla voce «Hook personale».
const diHook = (nome) => nome && (voci.find((v) => v.id === `jsx:${nome}`) ?? (/^use[A-Z]/.test(nome) ? voci.find((v) => v.id === 'jsx:Hook personale') : undefined))
function approfondisci(id, parola) {
  const fonte = document.getElementById(id)
  const dentro = $('#spiegazione')
  const voce = diHook(parola)
  if (voce) {
    dentro.innerHTML = `<h2>${nomeVoce(voce)}</h2><p>${voce.c}</p>${figuraVoce(voce)}${voce.v ? `<p><a href="#${voce.v}">Capitolo ${titoli[voce.v].numero}: ${titoli[voce.v].titolo}</a></p>` : ''}`
    disegnaCodice($('figure', dentro))
  } else {
    dentro.innerHTML = fonte.innerHTML
    $$('[id]', dentro).forEach((x) => x.removeAttribute('id'))
    $$('.avanti', dentro).forEach((x) => x.remove())
    $$('figure.codice', dentro).forEach((x) => { if (x.dataset.pronto !== undefined) { $('figcaption', x)?.remove(); delete x.dataset.pronto } disegnaCodice(x) })
  }
  dentro.insertAdjacentHTML('beforeend', voce ? '<p><a href="#t-jsx">Apri la tabella JSX</a></p>' : `<p><a class="tutta" href="#${id}">Apri «${titoli[id].titolo}» a tutta pagina</a></p>`)
  $('#approfondimento').scrollTop = 0
  vista('approfondimento')
}

// Regola CSS dietro a stili.nome
const fumetto = $('#fumetto')
function mostraRegola(a) {
  const fig = a.closest('figure.codice')
  const file = fig?.dataset.file ?? fileAperto
  const p = fig ? fig.closest('.pagina').dataset.passo : passo
  const fonti = fig ? originale(p) : progetto()
  const importato = /import stili from '([^']+)'/.exec(fonti[file])?.[1]
  const foglio = importato && risolvi(fonti, file, importato)
  if (!foglio) return
  const nome = a.dataset.css
  const regole = fonti[foglio].match(new RegExp(`(^|\\n)[^\\n{}]*\\.${nome}(?![\\w-])[^{}]*\\{[^}]*\\}`, 'g')) ?? []
  const codice = regole.join('\n').trim()
  fumetto.innerHTML = `<p><strong>.${nome}</strong> in ${foglio.split('/').pop()}</p><pre><code>${codiceHtml(codice, 'css')}</code></pre><p class="tasti"><button type="button" data-mostra="${moduloCss(fonti[foglio], foglio).nomi[nome] ?? ''}">Mostralo nell’app</button><button type="button" data-vai="${pulito(foglio)}">Apri il file CSS</button></p>`
  fumetto.showPopover()
  const r = a.getBoundingClientRect(), f = fumetto.getBoundingClientRect()
  fumetto.style.left = `${Math.max(8, Math.min(r.left, innerWidth - f.width - 8))}px`
  fumetto.style.top = `${r.bottom + f.height + 8 < innerHeight ? r.bottom + 6 : Math.max(8, r.top - f.height - 6)}px`
}
fumetto.addEventListener('click', (e) => {
  const { mostra, vai } = e.target.dataset
  if (mostra) { vista('app'); riquadro().contentWindow.postMessage({ evidenzia: mostra }, '*') }
  if (vai) apriFile(vai)
  if (mostra !== undefined || vai) fumetto.hidePopover()
})

document.addEventListener('click', (e) => {
  const a = e.target.closest('a')
  if (!a || e.ctrlKey || e.metaKey) return
  if (a.dataset.css) { e.preventDefault(); mostraRegola(a); return }
  if (a.dataset.import) {
    e.preventDefault()
    const da = a.closest('figure.codice')?.dataset.file ?? fileAperto
    const f = risolvi(dati.passi[passo], da, a.dataset.import)
    if (f) apriFile(f)
    return
  }
  const id = a.getAttribute('href')?.slice(1)
  if (a.classList.contains('tutta') || a.closest('.sommario, #indice, .avanti')) return
  if (id?.startsWith('t-') && !diHook(a.dataset.v)) {
    e.preventDefault()
    apriPannello({ tab: id.slice(2), voce: a.dataset.voce })
    return
  }
  if (/^(js|t)-/.test(id ?? '') && (a.closest('[data-tipo="cap"]') || a.closest('#banco'))) {
    e.preventDefault()
    approfondisci(id, a.dataset.v)
  }
})

// ---------- pagine ----------
function apriPagina() {
  const id = titoli[location.hash.slice(1)] ? location.hash.slice(1) : 'inizio'
  const pagina = titoli[id]
  aperta = id
  $$('.pagina:not([hidden]) figure.viva').forEach(spegni)
  $$('.pagina').forEach((s) => { s.hidden = s.id !== id })
  const sezione = document.getElementById(id)
  const tabella = $('[data-tabella]:empty', sezione)
  if (tabella) creaTabelle(tabella, { tabelle: dati.tabelle, voci, memoria, disegnaCodice, pagina: tabella.dataset.tabella })
  $$('figure.codice:not([data-pronto])', sezione).forEach(disegnaCodice)
  if (pannello.matches(':popover-open') && sezione.dataset.tipo === 'tab') pannello.hidePopover()
  document.title = id === 'inizio' ? 'React Pratico' : `${pagina.titolo} — React Pratico`
  document.body.dataset.tipo = sezione.dataset.tipo
  document.body.classList.remove('banco-aperto', 'banco-largo')
  $('#allarga').textContent = 'Allarga'
  $$('#linguette [data-gruppo]').forEach((b) => b.classList.toggle('attiva', b.dataset.gruppo === pagina.gruppo))
  testo.scrollTop = history.state?.scorri ?? 0
  if (sezione.dataset.passo) {
    if (passo !== sezione.dataset.passo || !riquadro().srcdoc) {
      passo = sezione.dataset.passo
      modifiche = {}
      fileAperto = ''
      delete banco.dataset.modifica
      $('#sorgente').innerHTML = ''
      avviaApp()
      albero()
    }
    banco.dataset.vista = 'app'
    $$('#viste button').forEach((b) => b.setAttribute('aria-selected', b.dataset.vista === 'app'))
  }
  if (sezione.dataset.tipo === 'cap' && id !== 'inizio') memoria.scrivi('ultimo', id)
  if (indice.matches(':popover-open')) indice.hidePopover()
  // Con il fuoco sul testo funzionano PagGiù, Fine e la barra spaziatrice.
  testo.focus({ preventScroll: true })
}
addEventListener('hashchange', apriPagina)
// Ogni pagina ricorda a che punto eri: serve quando torni indietro.
let pausa
testo.addEventListener('scroll', () => {
  clearTimeout(pausa)
  pausa = setTimeout(segnaPunto, 120)
})
const segnaPunto = () => { clearTimeout(pausa); pausa = null; history.replaceState({ scorri: testo.scrollTop }, '') }
document.addEventListener('click', () => { if (pausa) segnaPunto() }, true)

// ---------- indice a linguette ----------
const indice = $('#indice')
let letti = new Set(memoria.leggi('letti', []))
const segnaLetti = () => $$('a[data-cap]').forEach((a) => a.classList.toggle('letto', letti.has(a.dataset.cap)))
$('#linguette').addEventListener('click', (e) => {
  const b = e.target.closest('[data-gruppo]')
  if (!b) return
  if (b.dataset.gruppo === 'tab') {
    if (pannello.matches(':popover-open')) pannello.hidePopover()
    else apriPannello()
    return
  }
  const g = dati.gruppi.find((x) => x.id === b.dataset.gruppo)
  indice.style.setProperty('--tinta', `var(--t${dati.gruppi.indexOf(g) + 1})`)
  indice.innerHTML = `<h2>${g.titolo}</h2><ol>${dati.pagine.filter((p) => p.gruppo === g.id).map((p) => `<li><a data-cap="${p.id}" href="#${p.id}"${location.hash.slice(1) === p.id ? ' aria-current="page"' : ''}>${p.numero ? `<span class="n">${p.numero}</span>` : ''}<span>${p.titolo}</span></a></li>`).join('')}</ol>`
  segnaLetti()
  indice.showPopover()
})
document.addEventListener('change', (e) => {
  if (!e.target.matches('.fatto input')) return
  const id = e.target.closest('.pagina').id
  if (e.target.checked) letti.add(id)
  else letti.delete(id)
  memoria.scrivi('letti', [...letti])
  segnaLetti()
})
$$('.fatto input').forEach((x) => { x.checked = letti.has(x.closest('.pagina').id) })

// ---------- ricerca ----------
const cerca = $('#cerca'), campo = $('#cerca input')
let archivio
// I codici dei capitoli si disegnano all’apertura: qui si leggono dai file, così si trovano anche prima.
function soloTesto(id) {
  const copia = document.getElementById(id).cloneNode(true)
  copia.querySelectorAll('figure[data-file]').forEach((fig) => {
    const [da, a] = (fig.dataset.righe ?? '1-9999').split('-').map(Number)
    fig.textContent = originale(copia.dataset.passo)[fig.dataset.file].split('\n').slice(da - 1, a).join('\n')
  })
  copia.querySelectorAll('figcaption, .pillole, .fatto, .avanti').forEach((x) => x.remove())
  copia.querySelectorAll('h1, h2, h3, p, li, td, th, figure, div, summary').forEach((x) => x.append(' '))
  return copia.textContent.replace(/\s+/g, ' ')
}
const apriCerca = () => { cerca.showModal(); campo.select() }
$('#apri-cerca').addEventListener('click', apriCerca)
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, select')) return
  if (e.key === '/') { e.preventDefault(); apriCerca() }
  if (e.key.toLowerCase() === 't' && !cerca.open) {
    e.preventDefault()
    if (pannello.matches(':popover-open')) pannello.hidePopover()
    else apriPannello()
  }
})
campo.addEventListener('input', () => {
  archivio ??= dati.pagine.map((p) => ({ ...p, testo: soloTesto(p.id) }))
  const q = campo.value.trim().toLowerCase()
  const uscita = $('#cerca ul')
  if (q.length < 2) { uscita.innerHTML = ''; return }
  const trovati = archivio
    .map((p) => ({ p, t: p.titolo.toLowerCase().includes(q), dove: p.testo.toLowerCase().indexOf(q) }))
    .filter((x) => x.t || x.dove >= 0)
    .sort((a, b) => b.t - a.t)
    .slice(0, 14)
  const esatte = cercaVoci(voci, q)
  const comandi = (esatte.length || trovati.length ? esatte : cercaVoci(voci, q, true)).slice(0, trovati.length ? 6 : 14)
  uscita.innerHTML = comandi.map((v) => `<li><a href="#t-${v.tabella.id}" data-voce="${pulito(v.id)}"><strong>${nomeVoce(v)} nella tabella ${v.tabella.breve}</strong><span>${v.c.replace(/<[^>]+>/g, '')}</span></a></li>`).join('') + (trovati.length
    ? trovati.map(({ p, dove }) => {
      const da = dove < 40 ? 0 : p.testo.indexOf(' ', dove - 40) + 1
      return `<li><a href="#${p.id}"><strong>${p.titolo}</strong><span>${dove < 0 ? '' : pulito(p.testo.slice(da, dove + 90))}</span></a></li>`
    }).join('')
    : comandi.length ? '' : '<li>Niente contiene queste parole. Prova con una parola sola.</li>')
})
// In una casella di ricerca Esc cancella il testo: qui deve chiudere subito.
campo.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); cerca.close() } })
cerca.addEventListener('click', (e) => { if (e.target === cerca || e.target.closest('a')) cerca.close() })

// ---------- tabelle sopra l'area di lavoro ----------
const pannello = $('#pannello')
let tabelle, spostato = false
const telefono = matchMedia('(max-width: 700px)')
// Si apre sopra l'app. Se stai modificando un file, si sposta sopra il testo.
function accostaPannello() {
  if (spostato || telefono.matches) return
  const modifica = banco.dataset.vista === 'file' && banco.offsetParent !== null
  const b = banco.getBoundingClientRect()
  const libero = b.width && b.left > 60 && b.left < innerWidth ? b.left : innerWidth
  const largo = modifica ? Math.min(760, libero - 72) : Math.max(420, Math.min(760, innerWidth - libero || 680))
  Object.assign(pannello.style, { left: `${modifica ? 62 : innerWidth - largo - 8}px`, top: '8px', width: `${largo}px`, height: `${innerHeight - 16}px` })
}
function apriPannello(cosa = {}) {
  tabelle ??= creaTabelle($('#pannello > div'), { tabelle: dati.tabelle, voci, memoria, disegnaCodice })
  const est = banco.dataset.vista === 'file' && fileAperto.split('.').pop()
  const tab = cosa.tab ?? (dati.tabelle.some((t) => t.id === est) ? est : undefined)
  if (tab || cosa.voce) tabelle.apri({ ...cosa, tab })
  if (!pannello.matches(':popover-open')) {
    accostaPannello()
    pannello.showPopover()
  }
  $('#linguette [data-gruppo="tab"]').setAttribute('aria-expanded', 'true')
  tabelle.cerca().focus()
}
pannello.addEventListener('toggle', (e) => {
  if (e.newState === 'closed') $('#linguette [data-gruppo="tab"]').setAttribute('aria-expanded', 'false')
})
pannello.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); pannello.hidePopover(); testo.focus({ preventScroll: true }) } })
$('#pannello header').addEventListener('click', (e) => {
  const fa = e.target.dataset.fa
  if (fa === 'chiudi') pannello.hidePopover()
  if (fa === 'pagina') { location.hash = `t-${tabelle.tab()}`; pannello.hidePopover() }
})
$('#pannello header').addEventListener('pointerdown', (e) => {
  if (e.target.closest('button') || telefono.matches) return
  const r = pannello.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top
  const muovi = (m) => {
    spostato = true
    pannello.style.left = `${Math.max(0, Math.min(innerWidth - 120, m.clientX - dx))}px`
    pannello.style.top = `${Math.max(0, Math.min(innerHeight - 60, m.clientY - dy))}px`
  }
  const testa = e.currentTarget
  testa.setPointerCapture(e.pointerId)
  testa.addEventListener('pointermove', muovi)
  testa.addEventListener('pointerup', () => testa.removeEventListener('pointermove', muovi), { once: true })
})
addEventListener('resize', () => { if (pannello.matches(':popover-open')) { spostato = false; accostaPannello() } })

// ---------- tema ----------
const tema = (t) => { document.documentElement.dataset.tema = t; memoria.scrivi('tema', t) }
tema(memoria.leggi('tema', matchMedia('(prefers-color-scheme: dark)').matches ? 'scuro' : 'chiaro'))
$('#tema').addEventListener('click', () => {
  tema(scuro() ? 'chiaro' : 'scuro')
  avviaApp()
  $$('figure.viva').forEach((fig) => { if ($('.vivo iframe', fig)) vivi(fig) })
})

const ultimo = memoria.leggi('ultimo')
if (ultimo && titoli[ultimo]) {
  const riprendi = $('#riprendi')
  riprendi.href = `#${ultimo}`
  riprendi.textContent = `Riprendi da «${titoli[ultimo].titolo}»`
  riprendi.hidden = false
}
segnaLetti()
apriPagina()
