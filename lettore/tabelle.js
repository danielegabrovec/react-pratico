// Le tabelle: la stessa interfaccia serve nel riquadro sopra l'area di lavoro e nelle pagine del libro.
import { pulito } from './colora.js'

export const normale = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replaceAll('’', "'")
const VUOTE = new Set('a ad al alla ai agli alle che come con da dal dei del della di e gli i il in la le lo nel nella non o per senza si su tra un una uno'.split(' '))
// «filtrare», «filtra» e «filtro» devono trovare le stesse voci.
const radice = (p) => (p.length > 4 && /^[a-z]+$/.test(p) ? p.replace(/(?<=...)(are|ere|ire|ando|endo|[aeio])$/, '') : p)
export const parole = (testo) => {
  const tutte = normale(testo).split(/\s+/).filter(Boolean)
  const utili = tutte.filter((p) => !VUOTE.has(p)).map(radice)
  return utili.length ? utili : tutte
}

// Un nome preso dal linguaggio si scrive come codice, una frase come testo.
const diCodice = ({ n, k }) => {
  const prima = /^([A-ZÈ][a-zà-ù’]+)(?=$|[ ,])/.exec(n)?.[1]
  if (prima) return [`<${prima}`, `${prima}<`, `new ${prima}`].some((x) => k.includes(x))
  return !/^[a-zà-ù’]+( [a-zà-ù’]+)*$/i.test(n) || k.includes(n)
}
export const nomeVoce = (v) => (diCodice(v) ? `<code>${pulito(v.n)}</code>` : `<b>${pulito(v.n)}</b>`)

export function preparaVoci(tabelle) {
  return tabelle.flatMap((t) => t.gruppi.flatMap((g) => g.voci.map((v) => {
    const nome = normale(v.n), cosa = normale(`${v.c.replace(/<[^>]+>/g, '')} ${g.titolo} ${v.x ?? ''}`), codice = normale(v.k)
    return { ...v, tabella: t, gruppo: g.titolo, id: `${t.id}:${v.n}`, nome, cosa, codice, ling: v.l ?? t.lingua }
  })))
}

// Parole diverse per la stessa cosa.
const SIMILI = [
  'bottone pulsante button', 'disabilitare disattivare disabled', 'rotondo tondo arrotondato border-radius', 'casuale caso random',
  'server fetch api', 'salvare conservare memorizzare', 'cancellare eliminare togliere rimuovere delete', 'aggiungere inserire insert',
  'modificare cambiare aggiornare update', 'cartella directory', 'finestra dialog modale', 'elenco lista array', 'testo stringa',
  'immagine foto img', 'errore error', 'contare count numero', 'cercare trovare find', 'doppioni duplicati ripetizioni',
  'link collegamento', 'tendina select', 'spunta checkbox casella', 'colore color', 'spazio margine padding gap', 'scorrere scroll',
  'animazione animation transition', 'attesa aspettare await', 'filtrare filter', 'ordinare sort order', 'trasformare map', 'timer setTimeout setInterval', 'trascinare drag', 'tastiera tasto keydown',
].map((riga) => riga.split(' ').map((p) => radice(p.toLowerCase())))

// Prima le voci con la parola nel nome, poi nella spiegazione, infine nel codice.
const punti = (v, p) => (v.nome === p ? 12 : v.nome.startsWith(p) ? 8 : v.nome.includes(p) ? 6 : v.cosa.includes(p) ? 3 : v.codice.includes(p) ? 1 : 0)

// Di norma una voce deve contenere tutte le parole. Con «vicine» basta una parte, e contano di più le parole rare.
export function cercaVoci(voci, testo, vicine) {
  const cercate = parole(testo)
  if (!cercate.length) return voci
  const colonne = cercate.map((p) => {
    const simili = SIMILI.filter((s) => s.includes(p)).flat()
    const valori = voci.map((v) => Math.max(punti(v, p), ...simili.map((s) => punti(v, s) * 0.7)))
    const peso = vicine ? Math.log(1 + voci.length / (1 + valori.filter(Boolean).length)) : 1
    return valori.map((n) => n * peso)
  })
  return voci.map((v, i) => [colonne.every((c) => c[i]) || vicine ? colonne.reduce((s, c) => s + c[i], 0) : 0, v])
    .filter(([p]) => p).sort((a, b) => b[0] - a[0]).slice(0, vicine ? 12 : undefined).map(([, v]) => v)
}

export const figuraVoce = (v) => {
  const viva = v.ling === 'html' || v.ling === 'css' || v.h !== undefined || (/^[jt]sx$/.test(v.ling) && /export default/.test(v.k))
  const tipo = v.f ? '' : viva ? ' viva' : v.ling === 'js' && v.u !== undefined ? ' prova' : ''
  const html = v.h === undefined ? '' : ` data-html="${pulito(v.h)}"`
  const uscita = v.u === undefined || viva ? '' : `<output>${pulito(v.u)}</output>`
  return `<figure class="codice${tipo}" data-lingua="${v.ling}" data-voce="${pulito(v.id)}"${html}${v.a ? ` data-alto="${v.a}"` : ''}><pre><code>${pulito(v.k)}</code></pre>${uscita}</figure>`
}

export function creaTabelle(dove, { tabelle, voci, memoria, disegnaCodice, pagina }) {
  const $ = (s) => dove.querySelector(s)
  const stato = { tab: pagina ?? memoria.leggi('tabella', 'js'), argomento: '', testo: '', tutte: false, preferite: false }
  if (!tabelle.some((t) => t.id === stato.tab)) stato.tab = 'js'
  const preferiti = () => new Set(memoria.leggi('preferiti', []))

  dove.classList.add('tabelle')
  dove.innerHTML = `<div class="quali" role="group" aria-label="Scegli la tabella">${tabelle.map((t) => `<button type="button" data-tab="${t.id}">${t.breve}</button>`).join('')}</div>
    <div class="filtri"><input type="search" placeholder="Che cosa vuoi fare? Per esempio: ordinare un elenco" aria-label="Cerca nelle tabelle" autocomplete="off" spellcheck="false"><select aria-label="Argomento"></select>
    <label><input type="checkbox" name="tutte">In tutte le tabelle</label><label><input type="checkbox" name="preferite">Solo i preferiti</label></div>
    <div class="dentro"><div class="argomenti" role="group" aria-label="Argomenti"></div><div class="voci"></div></div>`
  const elenco = $('.voci')

  const mostraVoce = (v, aperta, conTabella = stato.tutte) => `<details class="voce${preferiti().has(v.id) ? ' amata' : ''}" data-id="${pulito(v.id)}"${aperta ? ' open' : ''}><summary>${nomeVoce(v)}<span>${v.c}</span>${conTabella ? `<small>${v.tabella.breve}</small>` : ''}</summary></details>`

  function disegna(daAprire) {
    const tab = tabelle.find((t) => t.id === stato.tab)
    dove.style.setProperty('--tinta', `var(--t${(tabelle.indexOf(tab) % 8) + 1})`)
    dove.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', !stato.tutte && b.dataset.tab === stato.tab))
    const amate = preferiti()
    const base = voci.filter((v) => (stato.tutte || v.tabella === tab) && (!stato.preferite || amate.has(v.id)))
    const trovate = cercaVoci(base, stato.testo)
    const gruppi = stato.tutte ? [] : tab.gruppi.map((g) => [g.titolo, trovate.filter((v) => v.gruppo === g.titolo).length])
    if (!gruppi.some(([g, n]) => g === stato.argomento && n)) stato.argomento = ''
    const voce = (titolo, quante, valore) => `<button type="button" data-argomento="${pulito(valore)}" aria-pressed="${valore === stato.argomento}"${quante ? '' : ' disabled'}>${pulito(titolo)}<small>${quante}</small></button>`
    $('.argomenti').innerHTML = stato.tutte ? '' : voce('Tutti gli argomenti', trovate.length, '') + gruppi.map(([g, n]) => voce(g, n, g)).join('')
    const scelta = $('select')
    scelta.hidden = stato.tutte
    scelta.innerHTML = `<option value="">Tutti gli argomenti (${trovate.length})</option>${gruppi.map(([g, n]) => `<option${g === stato.argomento ? ' selected' : ''}${n ? '' : ' disabled'} value="${pulito(g)}">${pulito(g)} (${n})</option>`).join('')}`
    const visibili = trovate.filter((v) => !stato.argomento || v.gruppo === stato.argomento)
    const mostrate = stato.tutte && !stato.testo && !stato.preferite ? [] : visibili.slice(0, stato.tutte ? 60 : 400)
    const aperta = (v) => v.id === daAprire || (pagina && !stato.tutte)
    // Se qui non c'è niente, si guarda nelle altre tabelle.
    const ovunque = trovate.length || !stato.testo ? [] : voci.filter((v) => !stato.preferite || amate.has(v.id))
    const esatte = stato.tutte ? [] : cercaVoci(ovunque, stato.testo).slice(0, 60)
    const altrove = esatte.length ? esatte : cercaVoci(ovunque, stato.testo, true)
    if (altrove.length) {
      elenco.innerHTML = `<p class="intro">${esatte.length ? `Nella tabella ${tab.breve} non c’è. Ecco le altre tabelle:` : 'Nessuna voce corrisponde del tutto. Queste si avvicinano:'}</p>${altrove.map((v) => mostraVoce(v, false, true)).join('')}`
    } else if (!mostrate.length) {
      elenco.innerHTML = `<p class="vuoto">${stato.tutte && !stato.testo && !stato.preferite ? 'Scrivi che cosa cerchi: la ricerca guarda in tutte le tabelle.' : stato.preferite && !amate.size ? 'Non hai ancora preferiti. Apri una voce e premi «Aggiungi ai preferiti».' : 'Nessuna voce corrisponde. Prova con un’altra parola.'}</p>`
    } else if (stato.testo || stato.tutte) {
      // I risultati di una ricerca stanno in ordine di somiglianza, senza titoli.
      elenco.innerHTML = mostrate.map((v) => mostraVoce(v, aperta(v))).join('')
    } else {
      elenco.innerHTML = (stato.argomento || !tab.intro ? '' : `<p class="intro">${tab.intro}</p>`) + tab.gruppi.map((g) => {
        const sue = mostrate.filter((v) => v.gruppo === g.titolo)
        return sue.length ? `<h2>${pulito(g.titolo)}</h2>${sue.map((v) => mostraVoce(v, aperta(v))).join('')}` : ''
      }).join('')
    }
    if (!pagina) memoria.scrivi('tabella', stato.tab)
  }

  // Il codice di una voce si prepara quando la apri.
  elenco.addEventListener('toggle', (e) => {
    const d = e.target
    if (!d.matches?.('.voce') || !d.open || d.querySelector('figure')) return
    const v = voci.find((x) => x.id === d.dataset.id)
    d.insertAdjacentHTML('beforeend', figuraVoce(v))
    const fig = d.querySelector('figure')
    disegnaCodice(fig)
    fig.querySelector('.tasti').insertAdjacentHTML('afterbegin', `<button type="button" data-preferito aria-pressed="${preferiti().has(v.id)}">${preferiti().has(v.id) ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}</button>`)
    if (v.v) fig.insertAdjacentHTML('afterend', `<p class="vedi"><a class="tutta" href="#${v.v}">Leggi la spiegazione completa</a></p>`)
  }, true)
  elenco.addEventListener('click', (e) => {
    const tasto = e.target.closest('[data-preferito]')
    if (!tasto) return
    const d = tasto.closest('.voce'), amate = preferiti()
    if (!amate.delete(d.dataset.id)) amate.add(d.dataset.id)
    memoria.scrivi('preferiti', [...amate])
    const ora = amate.has(d.dataset.id)
    d.classList.toggle('amata', ora)
    tasto.setAttribute('aria-pressed', ora)
    tasto.textContent = ora ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'
  })

  const cambia = (nuovo, daAprire) => {
    Object.assign(stato, nuovo)
    disegna(daAprire)
    const contenitore = pagina ? null : elenco.parentElement
    contenitore?.scrollTo(0, 0)
  }
  $('.quali').addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]')?.dataset.tab
    if (!tab) return
    if (pagina && tab !== pagina) { location.hash = `t-${tab}`; return }
    $('[name="tutte"]').checked = false
    cambia({ tab, argomento: '', tutte: false })
  })
  $('.argomenti').addEventListener('click', (e) => {
    const b = e.target.closest('[data-argomento]')
    if (!b) return
    cambia({ argomento: b.dataset.argomento })
    $(`.argomenti [aria-pressed="true"]`)?.focus()
  })
  $('select').addEventListener('change', (e) => cambia({ argomento: e.target.value }))
  $('.filtri [type="search"]').addEventListener('input', (e) => cambia({ testo: e.target.value }))
  dove.querySelectorAll('.filtri [type="checkbox"]').forEach((x) => x.addEventListener('change', () => cambia({ [x.name]: x.checked })))

  disegna()
  return {
    ridisegna: disegna,
    tab: () => stato.tab,
    apri({ tab, voce, testo = '' }) {
      const v = voce && voci.find((x) => x.id === voce)
      $('.filtri [type="search"]').value = testo
      dove.querySelectorAll('.filtri [type="checkbox"]').forEach((x) => { x.checked = false })
      cambia({ tab: v?.tabella.id ?? tab ?? stato.tab, argomento: '', testo, tutte: false, preferite: false }, v?.id)
      const d = v && elenco.querySelector(`[data-id="${CSS.escape(v.id)}"]`)
      if (d) elenco.parentElement.scrollTop = d.offsetTop - elenco.parentElement.offsetTop - 12
    },
    cerca: () => $('.filtri [type="search"]'),
  }
}
