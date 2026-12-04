export const intro = 'Ogni risultato è quello vero. Premi **Modifica** per cambiare il codice ed **Esegui** per vedere che cosa succede.'

export const tabelle = [
  ['Ricette pronte', [
    ['Ordinare per nome', 'Mette in ordine alfabetico un elenco di oggetti.', `const contatti = [{ nome: 'Zoe' }, { nome: 'Èlia' }, { nome: 'Dario' }]
const ordinati = contatti.toSorted((a, b) => a.nome.localeCompare(b.nome, 'it'))

console.log(ordinati)`, { cerca: 'ordine alfabetico sort' }],
    ['Ordinare per numero', 'Dal più piccolo al più grande. Scambia `a` e `b` per il contrario.', `const prodotti = [{ nome: 'Pane', prezzo: 3 }, { nome: 'Latte', prezzo: 1.5 }]

console.log(prodotti.toSorted((a, b) => a.prezzo - b.prezzo))`, { cerca: 'sort prezzo crescente decrescente' }],
    ['Ordinare per data', 'Dalla più vicina. Le date scritte come `2027-05-12` si confrontano come testi.', `const eventi = [{ giorno: '2027-06-01' }, { giorno: '2027-05-12' }]

console.log(eventi.toSorted((a, b) => a.giorno.localeCompare(b.giorno)))`],
    ['Cercare in un elenco', 'Trova anche con maiuscole, accenti e spazi diversi.', `const pulisci = (t) => t.trim().toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '')
const nomi = ['Nicolò', 'Anna', 'Niccolò']

console.log(nomi.filter((n) => pulisci(n).includes(pulisci(' NICOLO'))))`, { cerca: 'filtrare ricerca accenti' }],
    ['Togliere i doppioni', 'Tiene un valore solo per tipo.', `[...new Set(['Amici', 'Lavoro', 'Amici'])]`, { cerca: 'ripetizioni unici duplicati distinct' }],
    ['Togliere i doppioni per campo', 'Un oggetto solo per ogni `id`. Vince l’ultimo.', `const righe = [{ id: 1, nome: 'Anna' }, { id: 1, nome: 'Anna B.' }, { id: 2, nome: 'Marco' }]

console.log([...new Map(righe.map((r) => [r.id, r])).values()])`, { cerca: 'unici duplicati' }],
    ['Dividere in gruppi', 'Un elenco per ogni valore.', `const contatti = [
  { nome: 'Anna', gruppo: 'Amici' },
  { nome: 'Luca', gruppo: 'Lavoro' },
  { nome: 'Sara', gruppo: 'Amici' },
]

console.log(Object.groupBy(contatti, (c) => c.gruppo))`, { cerca: 'raggruppare group' }],
    ['Sommare un campo', 'Il totale di una colonna.', `const spese = [{ euro: 12 }, { euro: 8 }, { euro: 5 }]

console.log(spese.reduce((totale, s) => totale + s.euro, 0))`, { cerca: 'totale somma' }],
    ['Contare quante volte', 'Un numero per ogni valore.', `const voti = ['si', 'no', 'si', 'si']
const conto = {}
for (const v of voti) conto[v] = (conto[v] ?? 0) + 1

console.log(conto)`, { cerca: 'frequenza conteggio' }],
    ['Aggiungere a un elenco', 'Crea un elenco nuovo, come serve a React.', `const contatti = [{ id: 1, nome: 'Anna' }]
const nuovo = { id: 2, nome: 'Marco' }

console.log([...contatti, nuovo])`, { cerca: 'inserire stato copia' }],
    ['Togliere da un elenco', 'Copia senza l’elemento con quell’`id`.', `const contatti = [{ id: 1, nome: 'Anna' }, { id: 2, nome: 'Marco' }]

console.log(contatti.filter((c) => c.id !== 1))`, { cerca: 'eliminare cancellare rimuovere' }],
    ['Cambiare un elemento', 'Copia con una voce diversa in un solo oggetto.', `const contatti = [{ id: 1, nome: 'Anna' }, { id: 2, nome: 'Marco' }]

console.log(contatti.map((c) => (c.id === 2 ? { ...c, nome: 'Marta' } : c)))`, { cerca: 'modificare aggiornare' }],
    ['Dividere in pagine', 'Solo gli elementi della pagina scelta.', `const tutti = Array.from({ length: 23 }, (_, i) => i + 1)
const perPagina = 10
const pagina = 3

console.log(tutti.slice((pagina - 1) * perPagina, pagina * perPagina))
console.log('pagine:', Math.ceil(tutti.length / perPagina))`, { cerca: 'paginazione' }],
    ['Aspettare che smetta di scrivere', 'La funzione parte solo dopo una pausa. Utile per le ricerche.', `function ritarda(funzione, ms) {
  let attesa
  return (...valori) => {
    clearTimeout(attesa)
    attesa = setTimeout(() => funzione(...valori), ms)
  }
}

const cerca = ritarda((testo) => console.log('cerco', testo), 30)
cerca('a')
cerca('an')
cerca('anna')`, { cerca: 'debounce ritardo' }],
    ['Iniziale maiuscola', 'Solo la prima lettera.', `const nome = 'anna'

console.log(nome[0].toUpperCase() + nome.slice(1))`],
    ['Accorciare un testo', 'Taglia e mette i puntini.', `const accorcia = (t, max) => (t.length > max ? \`\${t.slice(0, max - 1)}…\` : t)

console.log(accorcia('Una nota piuttosto lunga', 14))`, { cerca: 'troncare puntini' }],
    ['Numero a caso', 'Da 1 a 6, estremi compresi.', `const dado = Math.floor(Math.random() * 6) + 1

console.log(dado >= 1 && dado <= 6)`, { cerca: 'casuale random' }],
    ['Codice unico', 'Un identificativo che non si ripete.', `const id = crypto.randomUUID()

console.log(id.length)`, { cerca: 'uuid identificativo' }],
    ['Tempo trascorso', 'Scrive «ieri», «3 ore fa».', `const scrivi = new Intl.RelativeTimeFormat('it', { numeric: 'auto' })

console.log(scrivi.format(-1, 'day'), scrivi.format(-3, 'hour'))`, { cerca: 'fa relativo' }],
  ]],
  ['Valori e operatori', [
    ['const e let', '`const` non si riassegna, `let` sì. Parti sempre da `const`.', `const nome = 'Anna'
let conto = 0
conto = conto + 1

console.log(nome, conto)`, { cerca: 'variabile dichiarare' }],
    ['=== e !==', 'Uguale e diverso, tipo compreso.', `console.log(3 === 3, 3 === '3', 3 !== 4)`],
    ['&& || !', 'E, oppure, non.', `console.log(true && false, true || false, !true)`],
    ['? :', 'Sceglie tra due valori.', `7 > 5 ? 'maggiore' : 'minore'`, { cerca: 'ternario condizione if' }],
    ['??', 'Ricambio per `null` e `undefined`.', `null ?? 'Senza nome'`, { cerca: 'predefinito manca' }],
    ['??=', 'Assegna solo se manca.', `const c = { nome: 'Anna' }
c.gruppo ??= 'Amici'

console.log(c)`],
    ['?.', 'Legge una voce solo se l’oggetto c’è.', `undefined?.nome`],
    ['%', 'Il resto della divisione. Serve per capire se un numero è pari.', `console.log(17 % 5, 8 % 2 === 0)`],
    ['**', 'Potenza.', `2 ** 10`],
    ['+=', 'Aggiunge al valore attuale.', `let n = 5
n += 3

console.log(n)`],
    ['typeof', 'Il tipo di un valore.', `console.log(typeof 'a', typeof 1, typeof true, typeof {}, typeof undefined)`],
    ['Boolean()', 'Vero o falso? Sono falsi `0`, testo vuoto, `null`, `undefined` e `NaN`.', `console.log(Boolean(''), Boolean(0), Boolean('0'), Boolean([]))`],
  ]],
  ['Testi', [
    ['`testo ${valore}`', 'Inserisce valori in un testo.', `const nome = 'Anna'

console.log(\`Ciao \${nome}, hai \${2 + 1} messaggi\`)`, { cerca: 'template unire concatenare' }],
    ['.length', 'Quanti caratteri ci sono.', `'Anna'.length`],
    ['.toUpperCase()', 'Tutto maiuscolo. `.toLowerCase()` fa il contrario.', `'anna'.toUpperCase()`],
    ['.trim()', 'Toglie gli spazi all’inizio e alla fine.', `'  Anna '.trim()`],
    ['testo.includes()', 'Dice se contiene un altro testo.', `'Anna Bianchi'.includes('Bian')`],
    ['.startsWith()', 'Dice se comincia così. `.endsWith()` guarda la fine.', `'+39 333'.startsWith('+39')`],
    ['testo.slice()', 'Prende una parte, da una posizione a un’altra esclusa.', `'Trieste'.slice(0, 3)`],
    ['.replaceAll()', 'Sostituisce tutte le volte che compare.', `'333 000 01'.replaceAll(' ', '')`],
    ['.split()', 'Divide il testo in un elenco.', `'Anna,Marco,Sara'.split(',')`],
    ['.padStart()', 'Aggiunge caratteri davanti fino alla lunghezza scelta.', `'7'.padStart(2, '0')`],
    ['.repeat()', 'Ripete il testo.', `'ab'.repeat(3)`],
    ['.indexOf()', 'La posizione, oppure -1 se non c’è.', `'Anna'.indexOf('z')`],
    ['testo.at()', 'Un carattere. I numeri negativi partono dalla fine.', `'Anna'.at(-1)`],
    ['.localeCompare()', 'Confronta due testi: negativo se il primo viene prima.', `'Anna'.localeCompare('Bruno', 'it')`],
    ['encodeURIComponent()', 'Prepara un testo per un indirizzo web.', `encodeURIComponent('Anna & Marco')`, { cerca: 'url spazi' }],
  ]],
  ['Numeri', [
    ['Number()', 'Da testo a numero.', `Number('42') + 1`, { cerca: 'convertire' }],
    ['Number.parseFloat()', 'Legge il numero all’inizio di un testo.', `Number.parseFloat('12.5 kg')`],
    ['Number.isNaN()', 'Vero se non è un numero valido.', `Number.isNaN(Number('ciao'))`],
    ['Number.isInteger()', 'Vero se non ha decimali.', `console.log(Number.isInteger(5), Number.isInteger(5.5))`],
    ['.toFixed()', 'Testo con i decimali scelti.', `(3.14159).toFixed(2)`],
    ['Math.round()', 'Arrotonda al più vicino.', `Math.round(4.6)`],
    ['Math.floor()', 'Arrotonda per difetto. `Math.ceil` per eccesso.', `console.log(Math.floor(4.9), Math.ceil(4.1))`],
    ['Math.max()', 'Il più grande. `Math.min` dà il più piccolo.', `Math.max(...[5, 12, 8])`],
    ['Tenere un numero tra due limiti', 'Mai sotto il minimo, mai sopra il massimo.', `const limita = (n, min, max) => Math.min(max, Math.max(min, n))

console.log(limita(130, 0, 100))`, { cerca: 'clamp' }],
    ['Prezzo in euro', 'Scrive un importo all’italiana.', `new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(12345.6)`, { cerca: 'soldi valuta formato' }],
    ['Percentuale', 'Da `0.256` a testo.', `new Intl.NumberFormat('it-IT', { style: 'percent', maximumFractionDigits: 1 }).format(0.256)`],
    ['0.1 + 0.2', 'I decimali sono approssimati: per i soldi conta i centesimi.', `console.log(0.1 + 0.2, (10 + 20) / 100)`],
  ]],
  ['Elenchi che restano intatti', [
    ['.map()', 'Trasforma ogni valore.', `[1, 2, 3].map((n) => n * 10)`],
    ['.filter()', 'Tiene quelli che rispettano la condizione.', `[5, 12, 8].filter((n) => n > 6)`],
    ['.find()', 'Il primo che corrisponde, oppure `undefined`.', `[5, 12, 8].find((n) => n > 6)`],
    ['.findIndex()', 'La posizione del primo che corrisponde.', `[5, 12, 8].findIndex((n) => n > 6)`],
    ['.some()', 'Ce n’è almeno uno?', `[5, 12, 8].some((n) => n > 10)`],
    ['.every()', 'Valgono tutti?', `[5, 12, 8].every((n) => n > 10)`],
    ['elenco.includes()', 'Contiene questo valore?', `['Anna', 'Marco'].includes('Anna')`],
    ['.reduce()', 'Riduce l’elenco a un valore solo.', `[5, 12, 8].reduce((somma, n) => somma + n, 0)`],
    ['.toSorted()', 'Copia ordinata. Per i numeri serve la funzione.', `[10, 9, 100].toSorted((a, b) => a - b)`],
    ['.toReversed()', 'Copia al contrario.', `[1, 2, 3].toReversed()`],
    ['.with()', 'Copia con un valore cambiato.', `['a', 'b', 'c'].with(1, 'X')`],
    ['.toSpliced()', 'Copia con valori tolti o aggiunti in mezzo.', `['a', 'b', 'd'].toSpliced(2, 0, 'c')`],
    ['elenco.slice()', 'Copia di una parte.', `['a', 'b', 'c', 'd'].slice(1, 3)`],
    ['[...a, ...b]', 'Unisce due elenchi.', `const a = [1, 2]
const b = [3, 4]

console.log([...a, ...b])`, { cerca: 'concat' }],
    ['.join()', 'Unisce i valori in un testo.', `['Anna', 'Marco'].join(' e ')`],
    ['.flatMap()', 'Trasforma e appiattisce.', `['a b', 'c'].flatMap((t) => t.split(' '))`],
    ['elenco.at()', 'Un valore per posizione, anche dalla fine.', `[1, 2, 3].at(-1)`, { cerca: 'ultimo primo elemento' }],
    ['Array.from()', 'Crea un elenco di numeri.', `Array.from({ length: 4 }, (_, i) => i + 1)`],
    ['Array.isArray()', 'È un elenco?', `console.log(Array.isArray([1]), Array.isArray({}))`],
  ]],
  ['Elenchi che vengono modificati', [
    ['.push()', 'Aggiunge in fondo. Non usarlo sullo stato di React.', `const a = [1, 2]
a.push(3)

console.log(a)`],
    ['.pop()', 'Toglie l’ultimo e lo restituisce.', `const a = [1, 2, 3]

console.log(a.pop(), a)`],
    ['.unshift()', 'Aggiunge all’inizio.', `const a = [2, 3]
a.unshift(1)

console.log(a)`],
    ['.shift()', 'Toglie il primo e lo restituisce.', `const a = [1, 2, 3]

console.log(a.shift(), a)`],
    ['.splice()', 'Toglie, o sostituisce, a partire da una posizione.', `const a = ['a', 'b', 'c']
a.splice(1, 1)

console.log(a)`],
    ['.sort()', 'Ordina l’elenco stesso.', `const a = ['c', 'a', 'b']
a.sort()

console.log(a)`],
  ]],
  ['Oggetti', [
    ['{ nome, eta }', 'Scrittura breve quando variabile e voce hanno lo stesso nome.', `const nome = 'Anna'
const eta = 30

console.log({ nome, eta })`],
    ['const { nome } = …', 'Prende le voci che servono.', `const contatto = { nome: 'Anna', eta: 30, email: 'a@example.com' }
const { nome, ...resto } = contatto

console.log(nome, resto)`, { cerca: 'destrutturazione' }],
    ['{ ...oggetto }', 'Copia con una modifica.', `const c = { nome: 'Anna', eta: 30 }

console.log({ ...c, eta: 31 })`, { cerca: 'spread' }],
    ['oggetto[chiave]', 'Il nome della voce sta in una variabile.', `const c = { nome: 'Anna' }
const campo = 'nome'

console.log(c[campo], { ...c, [campo]: 'Sara' })`],
    ['Object.keys()', 'I nomi delle voci. `Object.values` dà i valori.', `console.log(Object.keys({ nome: 'Anna', eta: 30 }), Object.values({ nome: 'Anna', eta: 30 }))`],
    ['Object.entries()', 'Coppie di nome e valore.', `Object.entries({ nome: 'Anna', eta: 30 })`],
    ['Object.fromEntries()', 'Da coppie a oggetto.', `Object.fromEntries([['nome', 'Anna'], ['eta', 30]])`],
    ['in', 'La voce esiste?', `'email' in { nome: 'Anna' }`],
    ['delete', 'Toglie una voce dall’oggetto.', `const c = { nome: 'Anna', eta: 30 }
delete c.eta

console.log(c)`],
    ['structuredClone()', 'Copia completa, anche di ciò che sta dentro.', `const a = { gruppi: ['Amici'] }
const b = structuredClone(a)
b.gruppi.push('Lavoro')

console.log(a, b)`, { cerca: 'copia profonda' }],
  ]],
  ['Condizioni e cicli', [
    ['if … else', 'Fa una cosa oppure un’altra.', `const eta = 20

if (eta >= 18) console.log('adulto')
else console.log('minorenne')`],
    ['return anticipato', 'Toglie di mezzo subito i casi speciali.', `function saluta(nome) {
  if (!nome) return 'Ciao!'
  return \`Ciao \${nome}!\`
}

console.log(saluta(), saluta('Anna'))`],
    ['switch', 'Sceglie tra molti valori.', `function icona(tipo) {
  switch (tipo) {
    case 'ok': return '✓'
    case 'errore': return '✗'
    default: return '?'
  }
}

console.log(icona('ok'), icona('altro'))`],
    ['oggetto al posto di switch', 'Più corto quando a ogni valore corrisponde un altro.', `const icone = { ok: '✓', errore: '✗' }

console.log(icone.ok, icone.altro ?? '?')`],
    ['for … of', 'Scorre i valori. Accetta `await`, `break` e `continue`.', `for (const nome of ['Anna', 'Marco']) {
  console.log(nome)
}`, { cerca: 'ciclo' }],
    ['for', 'Ripete un numero preciso di volte.', `for (let i = 0; i < 3; i++) console.log(i)`],
    ['while', 'Ripete finché la condizione è vera.', `let n = 20
while (n > 5) n = Math.floor(n / 2)

console.log(n)`],
    ['.entries()', 'Posizione e valore insieme.', `for (const [i, nome] of ['Anna', 'Marco'].entries()) console.log(i, nome)`],
  ]],
  ['Funzioni e classi', [
    ['function', 'Una funzione con un nome.', `function somma(a, b) {
  return a + b
}

console.log(somma(2, 3))`],
    ['=>', 'Funzione freccia.', `const somma = (a, b) => a + b

console.log(somma(2, 3))`],
    ['valore predefinito', 'Vale se l’argomento manca.', `const saluta = (nome = 'amico') => \`Ciao \${nome}\`

console.log(saluta())`],
    ['(...valori)', 'Raccoglie tutti gli argomenti in un elenco.', `const somma = (...n) => n.reduce((a, b) => a + b, 0)

console.log(somma(1, 2, 3, 4))`],
    ['funzione che crea una funzione', 'Ricorda i valori che ha intorno.', `const moltiplicaPer = (n) => (x) => x * n
const doppio = moltiplicaPer(2)

console.log(doppio(21))`, { cerca: 'closure chiusura' }],
    ['class', 'Un modello da cui creare oggetti.', `class Conto {
  #saldo = 0
  versa(euro) { this.#saldo += euro }
  get saldo() { return this.#saldo }
}

const c = new Conto()
c.versa(50)
console.log(c.saldo)`],
    ['extends', 'Una classe che parte da un’altra.', `class Errore404 extends Error {
  constructor(cosa) {
    super(\`\${cosa} non trovato\`)
    this.name = 'Errore404'
  }
}

console.log(new Errore404('Contatto').message)`],
  ]],
  ['Date', [
    ['Data di oggi per il database', 'Nel formato anno-mese-giorno, con l’ora di chi usa l’app.', `const oggi = new Date(2027, 4, 2)
const testo = [oggi.getFullYear(), oggi.getMonth() + 1, oggi.getDate()]
  .map((n) => String(n).padStart(2, '0'))
  .join('-')

console.log(testo)`, { cerca: 'iso formato' }],
    ['new Date()', 'Senza argomenti è adesso. I mesi partono da 0: maggio è 4.', `new Date(2027, 4, 12).getMonth()`],
    ['.getFullYear()', 'L’anno. `.getDate()` dà il giorno del mese, `.getDay()` quello della settimana.', `const d = new Date(2027, 4, 12)

console.log(d.getFullYear(), d.getDate(), d.getDay())`],
    ['Data scritta all’italiana', 'Breve oppure completa.', `const d = new Date(2027, 4, 12)

console.log(d.toLocaleDateString('it-IT'))
console.log(d.toLocaleDateString('it-IT', { dateStyle: 'full' }))`],
    ['Aggiungere giorni', 'Passa da solo al mese dopo.', `const d = new Date(2027, 4, 30)
d.setDate(d.getDate() + 3)

console.log(d.toLocaleDateString('it-IT'))`],
    ['Giorni tra due date', 'Sottraendo due date ottieni millisecondi.', `(Date.UTC(2027, 4, 12) - Date.UTC(2027, 4, 1)) / 86_400_000`],
    ['Età da una data', 'Conta gli anni compiuti in un certo giorno.', `function eta(nascita, oggi) {
  const anni = oggi.getFullYear() - nascita.getFullYear()
  const compiuti = new Date(oggi.getFullYear(), nascita.getMonth(), nascita.getDate()) <= oggi
  return compiuti ? anni : anni - 1
}

console.log(eta(new Date(1990, 7, 20), new Date(2027, 4, 12)))`],
  ]],
  ['Insiemi e mappe', [
    ['new Set()', 'Valori senza ripetizioni, con ricerca veloce.', `const scelti = new Set([1, 2])
scelti.add(2).add(3)

console.log(scelti.has(3), scelti.size, [...scelti])`],
    ['.union()', 'Unisce due insiemi. Ci sono anche `.intersection()` e `.difference()`.', `const a = new Set([1, 2])
const b = new Set([2, 3])

console.log(a.union(b), a.intersection(b), a.difference(b))`],
    ['new Map()', 'Coppie chiave e valore, in ordine.', `const m = new Map([['Anna', 3]])
m.set('Marco', 5)

console.log(m.get('Marco'), m.size)`],
  ]],
  ['Asincrono ed errori', [
    ['await', 'Aspetta il risultato di una promessa.', `const aspetta = (ms) => new Promise((fatto) => setTimeout(fatto, ms))

console.log('prima')
await aspetta(20)
console.log('dopo')`, { cerca: 'attesa pausa sleep' }],
    ['Promise.all()', 'Fa partire tutto insieme e aspetta la fine.', `console.log(await Promise.all([Promise.resolve(1), Promise.resolve(2)]))`],
    ['Promise.allSettled()', 'Aspetta tutte, anche se qualcuna fallisce.', `const esiti = await Promise.allSettled([
  Promise.resolve(1),
  Promise.reject(new Error('no')),
])

console.log(esiti.map((e) => e.status))`],
    ['try … catch … finally', 'Raccoglie un errore. `finally` viene eseguito sempre.', `try {
  await Promise.reject(new Error('rete assente'))
} catch (e) {
  console.log(e.message)
} finally {
  console.log('fine')
}`],
    ['throw', 'Segnala un errore con un messaggio chiaro.', `function dividi(a, b) {
  if (b === 0) throw new Error('Non si divide per zero')
  return a / b
}

try { dividi(1, 0) } catch (e) { console.log(e.message) }`],
    ['setTimeout()', 'Esegue più tardi. Il tempo è in millisecondi.', `setTimeout(() => console.log('dopo'), 20)
console.log('prima')`],
    ['setInterval()', 'Ripete a intervalli, finché non lo fermi.', `let n = 0
const ripeti = setInterval(() => {
  n += 1
  if (n === 3) clearInterval(ripeti)
}, 1000)

console.log('partito')`, { fermo: true }],
  ]],
  ['Richieste a un server', [
    ['Leggere dati', 'Il controllo di `ok` è indispensabile: un 404 non è un errore per `fetch`.', `async function leggiContatti() {
  const risposta = await fetch('/api/contatti')
  if (!risposta.ok) throw new Error(\`Il server ha risposto \${risposta.status}\`)
  return risposta.json()
}`, { fermo: true, cerca: 'chiamare server richiesta fetch get api' }],
    ['Inviare dati', 'Un oggetto diventa testo JSON.', `async function crea(contatto) {
  const risposta = await fetch('/api/contatti', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contatto),
  })
  if (!risposta.ok) throw new Error('Non salvato')
  return risposta.json()
}`, { fermo: true, cerca: 'chiamare server richiesta salvare fetch post api' }],
    ['Modificare ed eliminare', 'Cambiano il metodo e l’indirizzo.', `await fetch(\`/api/contatti/\${id}\`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(contatto),
})

await fetch(\`/api/contatti/\${id}\`, { method: 'DELETE' })`, { fermo: true, cerca: 'put delete' }],
    ['Annullare una richiesta', 'Quando la risposta non serve più.', `const controllo = new AbortController()
fetch('/api/contatti', { signal: controllo.signal })
  .then((r) => r.json())
  .catch((e) => {
    if (e.name !== 'AbortError') throw e
  })

controllo.abort()`, { fermo: true }],
    ['Tempo massimo', 'Dopo 5 secondi la richiesta fallisce.', `const risposta = await fetch('/api/contatti', {
  signal: AbortSignal.timeout(5000),
})`, { fermo: true, cerca: 'timeout' }],
    ['Parametri nell’indirizzo', 'Aggiunge da solo `&` e i codici per spazi e accenti.', `const p = new URLSearchParams({ cerca: 'Anna Bianchi', pagina: 2 })

console.log(\`/api/contatti?\${p}\`)`, { cerca: 'query url' }],
    ['Inviare un file', 'Non scrivere tu `Content-Type`: lo mette il browser.', `const dati = new FormData()
dati.append('foto', casella.files[0])

await fetch('/api/foto', { method: 'POST', body: dati })`, { fermo: true, cerca: 'upload caricare' }],
  ]],
  ['JSON e memoria del browser', [
    ['JSON.stringify()', 'Da dati a testo.', `JSON.stringify({ nome: 'Anna', eta: 30 })`],
    ['JSON.parse()', 'Da testo a dati.', `JSON.parse('{"nome":"Anna"}').nome`, { cerca: 'leggere file json' }],
    ['Salvare nel browser', 'Resta anche dopo la chiusura. Conserva solo testo.', `localStorage.setItem('tema', JSON.stringify({ scuro: true }))

const tema = JSON.parse(localStorage.getItem('tema')) ?? { scuro: false }`, { fermo: true, cerca: 'localstorage' }],
    ['Togliere dal browser', 'Una voce, oppure tutte.', `localStorage.removeItem('tema')
localStorage.clear()`, { fermo: true }],
    ['sessionStorage', 'Come `localStorage`, ma si svuota chiudendo la scheda.', `sessionStorage.setItem('bozza', 'Ciao')`, { fermo: true }],
  ]],
  ['Pagina ed eventi', [
    ['querySelector()', 'Trova un elemento con un selettore CSS.', `const titolo = document.querySelector('#titolo')
titolo.textContent = 'Testo nuovo'`, { html: '<h2 id="titolo">Testo vecchio</h2>', cerca: 'dom elemento' }],
    ['addEventListener()', 'Reagisce a un clic o a un altro evento.', `let n = 0
document.querySelector('button').addEventListener('click', (evento) => {
  n += 1
  evento.target.textContent = \`Premuto \${n} volte\`
})`, { html: '<button>Premi</button>', cerca: 'clic evento' }],
    ['createElement()', 'Crea un elemento e lo aggiunge.', `const voce = document.createElement('li')
voce.textContent = 'Voce nuova'
document.querySelector('ul').append(voce)`, { html: '<ul><li>Prima voce</li></ul>' }],
    ['classList', 'Aggiunge, toglie o alterna una classe.', `document.querySelector('button').onclick = () => {
  document.querySelector('p').classList.toggle('acceso')
}`, { html: '<style>.acceso{background:gold;color:#222}</style><p>Testo</p><button>Accendi o spegni</button>' }],
    ['dataset', 'Legge gli attributi `data-`.', `const b = document.querySelector('button')
b.onclick = () => { b.textContent = \`id numero \${b.dataset.id}\` }`, { html: '<button data-id="42">Che id ho?</button>' }],
    ['Leggere un modulo', 'Tutte le caselle in un oggetto.', `document.querySelector('form').addEventListener('submit', (evento) => {
  evento.preventDefault()
  const dati = Object.fromEntries(new FormData(evento.target))
  document.querySelector('output').textContent = JSON.stringify(dati)
})`, { html: '<form><input name="nome" value="Anna"> <input name="citta" value="Trieste"> <button>Invia</button></form><output></output>', cerca: 'form dati' }],
    ['Un ascolto per tanti elementi', 'Ascolta il contenitore e chiede chi è stato premuto.', `document.querySelector('ul').addEventListener('click', (evento) => {
  const voce = evento.target.closest('li')
  if (voce) voce.style.textDecoration = 'line-through'
})`, { html: '<ul><li>Pane</li><li>Latte</li><li>Uova</li></ul>', cerca: 'delegare' }],
    ['Copiare negli appunti', 'Funziona solo dopo un clic.', `document.querySelector('button').onclick = async (evento) => {
  await navigator.clipboard.writeText('Testo copiato')
  evento.target.textContent = 'Copiato'
}`, { fermo: true, cerca: 'clipboard' }],
    ['Scaricare un file', 'Crea il file in memoria e lo fa scaricare.', `const file = new Blob([JSON.stringify(dati, null, 2)], { type: 'application/json' })
const a = document.createElement('a')
a.href = URL.createObjectURL(file)
a.download = 'copia.json'
a.click()
URL.revokeObjectURL(a.href)`, { fermo: true, cerca: 'download esportare' }],
    ['Accorgersi che compare', 'Avvisa quando un elemento entra nello schermo.', `const guarda = new IntersectionObserver((visti) => {
  for (const v of visti) if (v.isIntersecting) console.log('ora si vede')
})
guarda.observe(document.querySelector('#fondo'))`, { html: '<p id="fondo">Elemento osservato</p>', cerca: 'scorrimento infinito lazy' }],
  ]],
  ['Espressioni regolari', [
    ['/testo/.test()', 'Il testo corrisponde? `i` ignora le maiuscole.', `/anna/i.test('Anna Bianchi')`, { cerca: 'regex' }],
    ['Controllare una email', 'Un controllo semplice: qualcosa, chiocciola, qualcosa, punto, qualcosa.', `const valida = (t) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(t)

console.log(valida('anna@example.com'), valida('anna@'))`, { cerca: 'validare regex' }],
    ['Controllare un telefono', 'Cifre e spazi, con un più facoltativo davanti.', `/^\\+?[\\d ]{6,20}$/.test('+39 333 000 0101')`, { cerca: 'validare numero regex' }],
    ['Controllare un CAP', 'Esattamente cinque cifre.', `console.log(/^\\d{5}$/.test('34121'), /^\\d{5}$/.test('3412'))`, { cerca: 'validare regex' }],
    ['.match()', 'Estrae le parti che corrispondono.', `'Dal 12 al 18 maggio'.match(/\\d+/g)`],
    ['Tenere solo le cifre', 'Toglie tutto il resto.', `'Tel. 333-000 01'.replace(/\\D/g, '')`],
    ['Gruppi con un nome', 'Divide una data nelle sue parti.', `const { anno, mese } = /^(?<anno>\\d{4})-(?<mese>\\d{2})/.exec('2027-05-12').groups

console.log(anno, mese)`],
  ]],
  ['Moduli', [
    ['export e import con nome', 'Quanti vuoi per file.', `// strumenti.js
export const somma = (a, b) => a + b

// app.js
import { somma } from './strumenti.js'`, { fermo: true }],
    ['export default', 'Uno solo per file. Chi importa sceglie il nome.', `// Menu.jsx
export default function Menu() { /* … */ }

// App.jsx
import Menu from './Menu.jsx'`, { fermo: true }],
    ['import con un altro nome', 'Evita due nomi uguali.', `import { formatta as formattaData } from './date.js'`, { fermo: true }],
    ['import()', 'Carica un file solo quando serve.', `const { esporta } = await import('./esporta.js')
esporta()`, { fermo: true, cerca: 'dinamico lazy' }],
  ]],
]
